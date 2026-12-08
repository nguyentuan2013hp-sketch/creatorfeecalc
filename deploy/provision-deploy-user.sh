#!/usr/bin/env bash
# CreatorFeeCalc one-time idempotent Tencent Cloud VPS deploy-user provisioning.
# Run once as root (or via full admin sudo):
#   sudo bash deploy/provision-deploy-user.sh [--show-key]
#
# What this script does (100% idempotent, preserves existing live files):
#   1. Creates restricted `deploy` system account (password disabled via `*`, /bin/bash shell).
#   2. Initializes /var/www/creatorfeecalc (keeping any existing flat files intact, owned by
#      deploy:www-data, dirs 755 / non-.sh files 644 / .sh files 755) and
#      /var/log/nginx/creatorfeecalc-*.log (www-data:adm 640).
#   3. Creates root:root 0700 backup directory /var/backups/cfc-nginx and installs root:root 0755
#      controlled wrapper /usr/local/sbin/cfc-sync-nginx supporting ONLY `--reload` (alias
#      `--reload-only`) and `--install <source_conf>` with TOCTOU-free staging, strict directive
#      allow/deny validation, off-tree backups (never polluting sites-enabled/ or conf.d/), and
#      automatic rollback on `nginx -t` / reload failure.
#   4. Atomically installs same-filesystem visudo-validated /etc/sudoers.d/creatorfeecalc-deploy
#      (0440) granting `deploy` NOPASSWD ONLY for /usr/local/sbin/cfc-sync-nginx.
#   5. Generates dedicated ed25519 SSH keypair (~deploy/.ssh/github_actions_creatorfeecalc) if
#      absent and idempotently authorizes its public key in ~deploy/.ssh/authorized_keys.
#   6. Prints ready-to-paste GitHub Actions Secrets values (private key shown only on first
#      generation or when `--show-key` is explicitly passed).
set -euo pipefail

SHOW_KEY=0
while [ "$#" -gt 0 ]; do
  case "$1" in
    --show-key)
      SHOW_KEY=1
      shift
      ;;
    -h|--help)
      echo "Usage: sudo bash $0 [--show-key]"
      exit 0
      ;;
    *)
      echo "[provision][ERROR] Unknown argument: $1" >&2
      echo "Usage: sudo bash $0 [--show-key]" >&2
      exit 2
      ;;
  esac
done

DEPLOY_USER="${DEPLOY_USER:-deploy}"
SITE_ROOT="${SITE_ROOT:-/var/www/creatorfeecalc}"
LOG_DIR="${LOG_DIR:-/var/log/nginx}"
BACKUP_DIR="${CFC_NGINX_BACKUP_DIR:-/var/backups/cfc-nginx}"
WRAPPER_PATH="${WRAPPER_PATH:-/usr/local/sbin/cfc-sync-nginx}"
SUDOERS_FILE="${SUDOERS_FILE:-/etc/sudoers.d/creatorfeecalc-deploy}"
SSH_KEY_NAME="${SSH_KEY_NAME:-github_actions_creatorfeecalc}"

log() {
  printf '[provision] %s\n' "$*"
}

die() {
  printf '[provision][ERROR] %s\n' "$*" >&2
  exit 1
}

if [ "$(id -u)" -ne 0 ]; then
  die "This script must be run as root (e.g. sudo bash deploy/provision-deploy-user.sh)."
fi

# ---------------------------------------------------------------------------
# Detect Nginx runtime user/group (Debian/Ubuntu www-data:adm vs RHEL nginx:nginx)
# ---------------------------------------------------------------------------
NGINX_USER=""
NGINX_LOG_GROUP=""
WEB_GROUP=""
if id -u www-data >/dev/null 2>&1; then
  NGINX_USER="www-data"
  WEB_GROUP="www-data"
  if getent group adm >/dev/null 2>&1; then
    NGINX_LOG_GROUP="adm"
  else
    NGINX_LOG_GROUP="www-data"
  fi
elif id -u nginx >/dev/null 2>&1; then
  NGINX_USER="nginx"
  WEB_GROUP="nginx"
  NGINX_LOG_GROUP="nginx"
else
  NGINX_USER="root"
  WEB_GROUP="${DEPLOY_USER}"
  NGINX_LOG_GROUP="root"
fi

# ---------------------------------------------------------------------------
# 1. Create restricted deploy user (password disabled with `*`, /bin/bash shell)
# ---------------------------------------------------------------------------
if id -u "${DEPLOY_USER}" >/dev/null 2>&1; then
  log "Deploy user '${DEPLOY_USER}' already exists; ensuring /bin/bash shell and passwordless-only login..."
  usermod -s /bin/bash "${DEPLOY_USER}" || true
else
  log "Creating restricted deploy user '${DEPLOY_USER}'..."
  useradd --create-home --shell /bin/bash --comment "CreatorFeeCalc Automated Deploy" "${DEPLOY_USER}"
fi

# Disable password login with `*` (safe for SSH pubkey auth even when UsePAM is disabled)
usermod -p '*' "${DEPLOY_USER}" >/dev/null 2>&1 || true

if ! getent group "${WEB_GROUP}" >/dev/null 2>&1; then
  WEB_GROUP="$(id -gn "${DEPLOY_USER}")"
fi

# ---------------------------------------------------------------------------
# 2. Initialize /var/www/creatorfeecalc (preserve existing live flat files!)
#    and /var/log/nginx/creatorfeecalc-*.log
# ---------------------------------------------------------------------------
log "Initializing ${SITE_ROOT} (preserving all existing live files)..."
mkdir -p \
  "${SITE_ROOT}" \
  "${SITE_ROOT}/releases" \
  "${SITE_ROOT}/shared" \
  "${SITE_ROOT}/.well-known/acme-challenge"

chown -R "${DEPLOY_USER}:${WEB_GROUP}" "${SITE_ROOT}"
find "${SITE_ROOT}" -type d -exec chmod 755 {} +
find "${SITE_ROOT}" -type f ! -name '*.sh' -exec chmod 644 {} +
find "${SITE_ROOT}" -type f -name '*.sh' -exec chmod 755 {} +

log "Initializing Nginx log files in ${LOG_DIR}..."
mkdir -p "${LOG_DIR}"
for logfile in \
  creatorfeecalc-access.log \
  creatorfeecalc-error.log \
  creatorfeecalc-events.log \
  creatorfeecalc-waitlist.log; do
  log_path="${LOG_DIR}/${logfile}"
  touch "${log_path}"
  chmod 640 "${log_path}"
  chown "${NGINX_USER}:${NGINX_LOG_GROUP}" "${log_path}"
done

log "Initializing root-only Nginx backup directory ${BACKUP_DIR}..."
mkdir -p "${BACKUP_DIR}"
chown root:root "${BACKUP_DIR}"
chmod 0700 "${BACKUP_DIR}"

# ---------------------------------------------------------------------------
# 3. Install root-owned controlled helper /usr/local/sbin/cfc-sync-nginx (0755)
# ---------------------------------------------------------------------------
log "Installing controlled Nginx sync wrapper at ${WRAPPER_PATH}..."
mkdir -p "$(dirname "${WRAPPER_PATH}")"

{
  printf '#!/usr/bin/env bash\n'
  printf '# Controlled root-owned Nginx sync/reload wrapper for CreatorFeeCalc.\n'
  printf '# Allowed actions ONLY:\n'
  printf '#   cfc-sync-nginx --reload\n'
  printf '#   cfc-sync-nginx --install <source_conf>\n'
  printf 'set -euo pipefail\n\n'
  printf 'DEFAULT_SITE_ROOT=%q\n' "${SITE_ROOT}"
  printf 'DEFAULT_BACKUP_DIR=%q\n' "${BACKUP_DIR}"
  cat <<'WRAPPER_EOF'

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"

# Sandbox overrides are honored ONLY when invoked unprivileged (tests) or for backup dir.
# Under root (production sudo with env_reset), paths remain pinned to hardened defaults.
if [ "$(id -u)" -ne 0 ]; then
  SITE_ROOT="${CFC_SITE_ROOT:-${DEFAULT_SITE_ROOT}}"
  NGINX_ETC_DIR="${CFC_NGINX_ETC_DIR:-/etc/nginx}"
  ALLOWED_TMP_PREFIX="${CFC_ALLOWED_TMP_PREFIX:-/tmp/creatorfeecalc-release-}"
  if [ -n "${CFC_TEST_PATH:-}" ]; then
    if command -v cygpath >/dev/null 2>&1; then
      export PATH="$(cygpath -u "${CFC_TEST_PATH}"):${PATH}"
    else
      export PATH="${CFC_TEST_PATH}:${PATH}"
    fi
  fi
else
  SITE_ROOT="${DEFAULT_SITE_ROOT}"
  NGINX_ETC_DIR="/etc/nginx"
  ALLOWED_TMP_PREFIX="/tmp/creatorfeecalc-release-"
fi
BACKUP_DIR="${CFC_NGINX_BACKUP_DIR:-${DEFAULT_BACKUP_DIR}}"

STAGED_CONF=""
cleanup_staged() {
  if [ -n "${STAGED_CONF}" ] && [ -e "${STAGED_CONF}" ]; then
    rm -f "${STAGED_CONF}"
  fi
}
trap cleanup_staged EXIT

usage() {
  echo "Usage: $0 [--reload | --install <source_conf>]" >&2
  exit 2
}

reload_nginx_service() {
  if command -v systemctl >/dev/null 2>&1; then
    systemctl reload nginx
  else
    nginx -s reload
  fi
}

detect_target_conf() {
  local candidate
  for candidate in \
    "${NGINX_ETC_DIR}/sites-available/creatorfeecalc.conf" \
    "${NGINX_ETC_DIR}/sites-enabled/creatorfeecalc.conf" \
    "${NGINX_ETC_DIR}/conf.d/creatorfeecalc.conf"; do
    if [ -e "${candidate}" ]; then
      printf '%s' "${candidate}"
      return 0
    fi
  done

  if [ -d "${NGINX_ETC_DIR}/sites-available" ]; then
    printf '%s' "${NGINX_ETC_DIR}/sites-available/creatorfeecalc.conf"
  else
    printf '%s' "${NGINX_ETC_DIR}/conf.d/creatorfeecalc.conf"
  fi
}

resolve_python_bin() {
  if command -v python3 >/dev/null 2>&1; then
    printf '%s' "python3"
  elif command -v python >/dev/null 2>&1; then
    printf '%s' "python"
  else
    printf '%s' ""
  fi
}

to_py_path() {
  if command -v cygpath >/dev/null 2>&1; then
    cygpath -w "$1"
  else
    printf '%s' "$1"
  fi
}

stage_source_no_toctou() {
  local src_path="$1"
  local dst_path="$2"
  local py_bin
  py_bin="$(resolve_python_bin)"

  if [ -n "${py_bin}" ]; then
    "${py_bin}" - "$(to_py_path "${src_path}")" "$(to_py_path "${dst_path}")" <<'PYSTAGE'
import os
import stat
import sys

src_path, dst_path = sys.argv[1], sys.argv[2]

if os.path.islink(src_path):
    sys.stderr.write(f"[cfc-sync-nginx][ERROR] Refusing symlink source config: {src_path}\n")
    sys.exit(1)

flags = os.O_RDONLY | getattr(os, "O_NOFOLLOW", 0)
if hasattr(os, "O_BINARY"):
    flags |= os.O_BINARY

try:
    fd = os.open(src_path, flags)
except OSError as exc:
    sys.stderr.write(f"[cfc-sync-nginx][ERROR] Failed to open source safely (O_NOFOLLOW): {exc}\n")
    sys.exit(1)

try:
    st = os.fstat(fd)
    if not stat.S_ISREG(st.st_mode):
        sys.stderr.write(f"[cfc-sync-nginx][ERROR] Source is not a regular file: {src_path}\n")
        sys.exit(1)
    if st.st_size > 262144:
        sys.stderr.write("[cfc-sync-nginx][ERROR] Source config exceeds 256KB limit.\n")
        sys.exit(1)
    chunks = []
    while True:
        chunk = os.read(fd, 65536)
        if not chunk:
            break
        chunks.append(chunk)
    data = b"".join(chunks)
finally:
    os.close(fd)

with open(dst_path, "wb") as out:
    out.write(data)
PYSTAGE
  else
    cp -P "${src_path}" "${dst_path}"
    if [ ! -f "${dst_path}" ] || [ -L "${dst_path}" ]; then
      echo "[cfc-sync-nginx][ERROR] Staged source is not a regular file: ${dst_path}" >&2
      exit 1
    fi
  fi
  chmod 0600 "${dst_path}"
}

validate_staged_nginx_conf() {
  local staged_path="$1"
  local py_bin
  py_bin="$(resolve_python_bin)"

  if [ -n "${py_bin}" ]; then
    "${py_bin}" - "$(to_py_path "${staged_path}")" "${SITE_ROOT}" <<'PYVALIDATE'
import re
import sys

conf_path, site_root = sys.argv[1], sys.argv[2]
site_root = site_root.rstrip("/")

with open(conf_path, "r", encoding="utf-8", errors="strict") as f:
    text = f.read()

if "\x00" in text:
    sys.stderr.write("[cfc-sync-nginx][ERROR] Null byte detected in Nginx config.\n")
    sys.exit(1)

# Tokenize Nginx statements while respecting single/double quotes and Nginx # comments
statements = []
cur_tokens = []
buf = []
in_quote = None
i = 0
n = len(text)

while i < n:
    ch = text[i]
    if in_quote:
        if ch == "\\" and i + 1 < n:
            buf.append(text[i + 1])
            i += 2
            continue
        if ch == in_quote:
            in_quote = None
            i += 1
            continue
        buf.append(ch)
        i += 1
        continue

    if ch in ("'", '"'):
        in_quote = ch
        i += 1
        continue

    if ch == "#" and not buf:
        while i < n and text[i] != "\n":
            i += 1
        continue

    if ch in (" ", "\t", "\r", "\n"):
        if buf:
            cur_tokens.append("".join(buf))
            buf = []
        i += 1
        continue

    if ch in (";", "{", "}"):
        if buf:
            cur_tokens.append("".join(buf))
            buf = []
        if cur_tokens:
            statements.append(cur_tokens)
            cur_tokens = []
        i += 1
        continue

    buf.append(ch)
    i += 1

if buf:
    cur_tokens.append("".join(buf))
if cur_tokens:
    statements.append(cur_tokens)

forbidden_exact = {
    "include",
    "load_module",
    "user",
    "pid",
    "alias",
    "autoindex",
    "client_body_temp_path",
    "proxy_temp_path",
    "fastcgi_temp_path",
    "uwsgi_temp_path",
    "scgi_temp_path",
    "ssl_password_file",
    "auth_basic_user_file",
    "dav_methods",
    "fastcgi_pass",
    "uwsgi_pass",
    "scgi_pass",
    "grpc_pass",
}
forbidden_prefixes = ("perl_", "lua_", "js_")
log_path_re = re.compile(r"^/var/log/nginx/creatorfeecalc-[A-Za-z0-9_-]+\.log$")
allowed_roots = {site_root, f"{site_root}/current"}
allowed_proxy = "http://127.0.0.1:18089/_waitlist_sink"

def reject(msg):
    sys.stderr.write(f"[cfc-sync-nginx][REJECTED] {msg}\n")
    sys.exit(1)

for stmt in statements:
    directive = stmt[0]
    args = stmt[1:]

    if directive in forbidden_exact or directive.startswith(forbidden_prefixes) or "_by_lua" in directive:
        reject(f"Forbidden Nginx directive: {directive}")

    if directive == "access_log":
        if not args:
            reject("access_log missing destination argument")
        target = args[0]
        if target != "off":
            if ".." in target or not log_path_re.match(target):
                reject(f"access_log target not in whitelist: {target}")

    elif directive == "error_log":
        if not args:
            reject("error_log missing destination argument")
        target = args[0]
        if ".." in target or not log_path_re.match(target):
            reject(f"error_log target not in whitelist: {target}")

    elif directive == "root":
        if len(args) != 1:
            reject(f"root directive must have exactly 1 argument, got: {args}")
        target = args[0]
        if ".." in target or target not in allowed_roots:
            reject(f"root target not in whitelist ({sorted(allowed_roots)}): {target}")

    elif directive == "proxy_pass":
        if len(args) != 1 or args[0] != allowed_proxy:
            reject(f"proxy_pass target not in whitelist ({allowed_proxy}): {args}")

    elif directive in ("ssl_certificate", "ssl_certificate_key"):
        if len(args) != 1:
            reject(f"{directive} must have exactly 1 argument")
        target = args[0]
        if ".." in target or not (
            target.startswith("/etc/letsencrypt/live/") or target.startswith("/etc/nginx/ssl/")
        ):
            reject(f"{directive} path not in whitelist: {target}")
PYVALIDATE
  else
    # Strict awk/grep fallback when python3 is unavailable
    local cleaned
    cleaned="$(sed -E 's/^[[:space:]]*#.*$//' "${staged_path}")"
    if printf '%s\n' "${cleaned}" | grep -Eq '(^|[[:space:];{}])(include|load_module|user|pid|alias|autoindex|perl_[A-Za-z0-9_]*|lua_[A-Za-z0-9_]*|js_[A-Za-z0-9_]*|[A-Za-z0-9_]*_by_lua[A-Za-z0-9_]*|client_body_temp_path|proxy_temp_path|fastcgi_temp_path|uwsgi_temp_path|scgi_temp_path|ssl_password_file|auth_basic_user_file|dav_methods|fastcgi_pass|uwsgi_pass|scgi_pass|grpc_pass)([[:space:];{]|$)'; then
      echo "[cfc-sync-nginx][REJECTED] Forbidden Nginx directive detected (fallback validator)." >&2
      exit 1
    fi
    if printf '%s\n' "${cleaned}" | grep -Eq '\.\.'; then
      echo "[cfc-sync-nginx][REJECTED] Path traversal '..' detected in Nginx config." >&2
      exit 1
    fi
    local stmts
    stmts="$(printf '%s\n' "${cleaned}" | tr '{};' '\n\n\n')"
    while IFS= read -r line; do
      [ -z "${line}" ] && continue
      set -- ${line}
      [ "$#" -eq 0 ] && continue
      case "$1" in
        access_log)
          dest="${2:-}"
          if [ "${dest}" != "off" ] && ! printf '%s' "${dest}" | grep -Eq '^/var/log/nginx/creatorfeecalc-[A-Za-z0-9_-]+\.log$'; then
            echo "[cfc-sync-nginx][REJECTED] access_log target not in whitelist: ${dest}" >&2
            exit 1
          fi
          ;;
        error_log)
          dest="${2:-}"
          if ! printf '%s' "${dest}" | grep -Eq '^/var/log/nginx/creatorfeecalc-[A-Za-z0-9_-]+\.log$'; then
            echo "[cfc-sync-nginx][REJECTED] error_log target not in whitelist: ${dest}" >&2
            exit 1
          fi
          ;;
        root)
          dest="${2:-}"
          if [ "${dest}" != "${SITE_ROOT}" ] && [ "${dest}" != "${SITE_ROOT}/current" ]; then
            echo "[cfc-sync-nginx][REJECTED] root target not in whitelist: ${dest}" >&2
            exit 1
          fi
          ;;
        proxy_pass)
          dest="${2:-}"
          if [ "${dest}" != "http://127.0.0.1:18089/_waitlist_sink" ]; then
            echo "[cfc-sync-nginx][REJECTED] proxy_pass target not in whitelist: ${dest}" >&2
            exit 1
          fi
          ;;
        ssl_certificate|ssl_certificate_key)
          dest="${2:-}"
          case "${dest}" in
            /etc/letsencrypt/live/*|/etc/nginx/ssl/*) ;;
            *)
              echo "[cfc-sync-nginx][REJECTED] $1 path not in whitelist: ${dest}" >&2
              exit 1
              ;;
          esac
          ;;
      esac
    done <<< "${stmts}"
  fi
}

if [ "$#" -lt 1 ]; then
  usage
fi

case "$1" in
  --reload|--reload-only)
    if [ "$#" -ne 1 ]; then
      usage
    fi
    nginx -t
    reload_nginx_service
    ;;
  --install)
    if [ "$#" -ne 2 ]; then
      usage
    fi
    src_conf="$2"
    if [ -z "${src_conf}" ] || [ ! -f "${src_conf}" ]; then
      echo "[cfc-sync-nginx][ERROR] Source config does not exist or is not a regular file: ${src_conf}" >&2
      exit 1
    fi
    if [ -L "${src_conf}" ]; then
      echo "[cfc-sync-nginx][ERROR] Refusing symlink source config: ${src_conf}" >&2
      exit 1
    fi

    real_src="$(readlink -f "${src_conf}")"
    if [ ! -f "${real_src}" ] || [ -L "${real_src}" ]; then
      echo "[cfc-sync-nginx][ERROR] Resolved source is not a regular file: ${real_src}" >&2
      exit 1
    fi

    case "${real_src}" in
      "${ALLOWED_TMP_PREFIX}"*/*|"${SITE_ROOT}"/*)
        ;;
      *)
        echo "[cfc-sync-nginx][ERROR] Refusing source outside allowed release/site directories: ${real_src}" >&2
        exit 1
        ;;
    esac

    # Ensure root-only backup/staging dir exists (mode 0700)
    mkdir -p "${BACKUP_DIR}"
    chmod 0700 "${BACKUP_DIR}"

    # Eliminate TOCTOU: copy once via O_NOFOLLOW into root-owned 0600 temp file;
    # all subsequent validation and install read ONLY STAGED_CONF.
    STAGED_CONF="$(mktemp "${BACKUP_DIR}/.staged-conf.XXXXXX")"
    chmod 0600 "${STAGED_CONF}"
    stage_source_no_toctou "${real_src}" "${STAGED_CONF}"

    # Strict directive allow/deny validation on the isolated root-owned staged copy
    validate_staged_nginx_conf "${STAGED_CONF}"

    target_conf="$(detect_target_conf)"
    if [ -L "${target_conf}" ]; then
      target_conf="$(readlink -f "${target_conf}")"
    fi
    real_etc="$(readlink -f "${NGINX_ETC_DIR}" 2>/dev/null || printf '%s' "${NGINX_ETC_DIR}")"
    case "${target_conf}" in
      "${NGINX_ETC_DIR}"/*|"${real_etc}"/*)
        ;;
      *)
        echo "[cfc-sync-nginx][ERROR] Refusing target outside ${NGINX_ETC_DIR}: ${target_conf}" >&2
        exit 1
        ;;
    esac

    # Backups ALWAYS go to dedicated BACKUP_DIR — NEVER inside sites-enabled/ or conf.d/!
    backup_conf=""
    created_new=0
    if [ -f "${target_conf}" ]; then
      backup_conf="${BACKUP_DIR}/creatorfeecalc.conf.bak.$(date -u +%Y%m%dT%H%M%SZ)-$$"
      cp -a "${target_conf}" "${backup_conf}"
      chmod 0600 "${backup_conf}"
    else
      created_new=1
    fi

    if [ "$(id -u)" -eq 0 ]; then
      install -m 0644 -o root -g root "${STAGED_CONF}" "${target_conf}"
    else
      install -m 0644 "${STAGED_CONF}" "${target_conf}"
    fi

    if [ "${target_conf}" = "${NGINX_ETC_DIR}/sites-available/creatorfeecalc.conf" ] \
      && [ -d "${NGINX_ETC_DIR}/sites-enabled" ] \
      && [ ! -e "${NGINX_ETC_DIR}/sites-enabled/creatorfeecalc.conf" ]; then
      ln -sfn "${NGINX_ETC_DIR}/sites-available/creatorfeecalc.conf" "${NGINX_ETC_DIR}/sites-enabled/creatorfeecalc.conf"
    fi

    if ! nginx -t; then
      if [ -n "${backup_conf}" ] && [ -f "${backup_conf}" ]; then
        cp -a "${backup_conf}" "${target_conf}"
      elif [ "${created_new}" -eq 1 ]; then
        rm -f "${target_conf}"
      fi
      echo "[cfc-sync-nginx][ERROR] nginx -t failed; restored previous config from ${backup_conf:-none}." >&2
      exit 1
    fi

    if ! reload_nginx_service; then
      if [ -n "${backup_conf}" ] && [ -f "${backup_conf}" ]; then
        cp -a "${backup_conf}" "${target_conf}"
        nginx -t >/dev/null 2>&1 && reload_nginx_service >/dev/null 2>&1 || true
      fi
      echo "[cfc-sync-nginx][ERROR] nginx reload failed; restored previous config from ${backup_conf:-none}." >&2
      exit 1
    fi
    ;;
  *)
    usage
    ;;
esac
WRAPPER_EOF
} > "${WRAPPER_PATH}"

chown root:root "${WRAPPER_PATH}"
chmod 0755 "${WRAPPER_PATH}"

# ---------------------------------------------------------------------------
# 4. Atomically install least-privilege sudoers rule (same-FS + visudo -cf)
# ---------------------------------------------------------------------------
log "Writing least-privilege sudoers file ${SUDOERS_FILE}..."
if ! command -v visudo >/dev/null 2>&1; then
  die "visudo not found; install sudo package before configuring sudoers."
fi

SUDOERS_DIR="$(dirname "${SUDOERS_FILE}")"
mkdir -p "${SUDOERS_DIR}"
# Dot-prefixed temp file in same directory (sudo ignores files containing '.') for atomic mv
TMP_SUDOERS="$(mktemp "${SUDOERS_DIR}/.creatorfeecalc-deploy.tmp.XXXXXX")"
trap 'rm -f "${TMP_SUDOERS}"' EXIT

cat <<EOF > "${TMP_SUDOERS}"
# Managed by CreatorFeeCalc deploy/provision-deploy-user.sh
# Least-privilege sudoers: allow ONLY the root-owned controlled Nginx sync wrapper.
Defaults:${DEPLOY_USER} env_reset, !requiretty
${DEPLOY_USER} ALL=(root) NOPASSWD: ${WRAPPER_PATH}
EOF

chown root:root "${TMP_SUDOERS}"
chmod 0440 "${TMP_SUDOERS}"

if ! visudo -cf "${TMP_SUDOERS}" >/dev/null; then
  die "visudo -cf validation failed for generated sudoers file; aborting without modifying ${SUDOERS_FILE}."
fi

mv -f "${TMP_SUDOERS}" "${SUDOERS_FILE}"
chown root:root "${SUDOERS_FILE}"
chmod 0440 "${SUDOERS_FILE}"
visudo -cf "${SUDOERS_FILE}" >/dev/null
log "Validated ${SUDOERS_FILE} with visudo -cf (mode 0440)."

# ---------------------------------------------------------------------------
# 5. Generate dedicated ed25519 SSH keypair for GitHub Actions (idempotent)
# ---------------------------------------------------------------------------
DEPLOY_HOME="$(getent passwd "${DEPLOY_USER}" | cut -d: -f6)"
if [ -z "${DEPLOY_HOME}" ] || [ ! -d "${DEPLOY_HOME}" ]; then
  die "Could not resolve home directory for user '${DEPLOY_USER}'."
fi

DEPLOY_GROUP="$(id -gn "${DEPLOY_USER}")"
SSH_DIR="${DEPLOY_HOME}/.ssh"
KEY_PATH="${SSH_DIR}/${SSH_KEY_NAME}"
PUB_PATH="${KEY_PATH}.pub"
AUTH_KEYS="${SSH_DIR}/authorized_keys"

mkdir -p "${SSH_DIR}"
chown "${DEPLOY_USER}:${DEPLOY_GROUP}" "${SSH_DIR}"
chmod 700 "${SSH_DIR}"

KEY_NEWLY_CREATED=0
if [ ! -f "${KEY_PATH}" ]; then
  log "Generating dedicated ed25519 SSH deploy key at ${KEY_PATH}..."
  ssh-keygen -t ed25519 -N "" -C "github-actions-creatorfeecalc@${DEPLOY_USER}" -f "${KEY_PATH}" >/dev/null
  KEY_NEWLY_CREATED=1
else
  log "SSH deploy key already exists at ${KEY_PATH}; reusing existing keypair."
fi

chown "${DEPLOY_USER}:${DEPLOY_GROUP}" "${KEY_PATH}" "${PUB_PATH}"
chmod 600 "${KEY_PATH}"
chmod 644 "${PUB_PATH}"

touch "${AUTH_KEYS}"
PUB_KEY_CONTENT="$(cat "${PUB_PATH}")"
if ! grep -qxF "${PUB_KEY_CONTENT}" "${AUTH_KEYS}"; then
  if [ -s "${AUTH_KEYS}" ] && [ "$(tail -c 1 "${AUTH_KEYS}" | wc -l)" -eq 0 ]; then
    printf '\n' >> "${AUTH_KEYS}"
  fi
  printf '%s\n' "${PUB_KEY_CONTENT}" >> "${AUTH_KEYS}"
  log "Added public key to ${AUTH_KEYS}."
else
  log "Public key already present in ${AUTH_KEYS}."
fi

chown "${DEPLOY_USER}:${DEPLOY_GROUP}" "${AUTH_KEYS}"
chmod 600 "${AUTH_KEYS}"

# ---------------------------------------------------------------------------
# 6. Print copy-ready GitHub Actions Secrets instructions (never commit keys!)
# ---------------------------------------------------------------------------
DETECTED_IP=""
if command -v curl >/dev/null 2>&1; then
  DETECTED_IP="$(curl -fsS --max-time 3 https://api.ipify.org 2>/dev/null || curl -fsS --max-time 3 https://ifconfig.me 2>/dev/null || true)"
fi
if [ -z "${DETECTED_IP}" ] && command -v hostname >/dev/null 2>&1; then
  DETECTED_IP="$(hostname -I 2>/dev/null | awk '{print $1}' || true)"
fi
if [ -z "${DETECTED_IP}" ]; then
  DETECTED_IP="<YOUR_TENCENT_VPS_PUBLIC_IP>"
fi

cat <<EOF

========================================================================
CreatorFeeCalc Tencent Cloud VPS Deploy User Provisioning Complete
========================================================================

Add the following 3 required secrets in:
  GitHub Repo -> Settings -> Secrets and variables -> Actions -> New repository secret

1) DEPLOY_HOST
   ${DETECTED_IP}

2) DEPLOY_USER
   ${DEPLOY_USER}

3) DEPLOY_SSH_KEY
EOF

if [ "${KEY_NEWLY_CREATED}" -eq 1 ] || [ "${SHOW_KEY}" -eq 1 ]; then
  cat <<EOF
   Copy the ENTIRE block below (including BEGIN/END lines):
------------------------------------------------------------------------
$(cat "${KEY_PATH}")
------------------------------------------------------------------------
EOF
else
  cat <<EOF
   Existing private key preserved at: ${KEY_PATH}
   (Hidden on idempotent re-runs to minimize terminal exposure; re-run with --show-key to display.)
EOF
fi

cat <<EOF

Optional secrets:
  - DEPLOY_PORT           (SSH port, default: 22)
  - CF_ZONE_ID            (Cloudflare Zone ID for Stage 4 edge cache purge)
  - CF_CACHE_PURGE_TOKEN  (Cloudflare API Token with Zone -> Cache Purge permission)

SECURITY REMINDER:
  Never commit the private key to Git!
========================================================================
EOF
