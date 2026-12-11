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

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"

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
SITE_ROOT="${SITE_ROOT%/}"
[ -n "${SITE_ROOT}" ] || SITE_ROOT="/var/www/creatorfeecalc"
LOG_DIR="${LOG_DIR:-/var/log/nginx}"
BACKUP_DIR="${CFC_NGINX_BACKUP_DIR:-/var/backups/cfc-nginx}"
BACKUP_DIR="${BACKUP_DIR%/}"
[ -n "${BACKUP_DIR}" ] || BACKUP_DIR="/var/backups/cfc-nginx"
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

if ! command -v python3 >/dev/null 2>&1 || ! python3 -c "import ipaddress, sys" >/dev/null 2>&1; then
  die "python3 is required in PATH (${PATH}) for TOCTOU-free Nginx staging and lexical allowlist validation (fail-closed)."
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
  printf 'SITE_ROOT=%q\n' "${SITE_ROOT}"
  printf 'BACKUP_DIR=%q\n' "${BACKUP_DIR}"
  printf 'NGINX_ETC_DIR="/etc/nginx"\n'
  printf 'ALLOWED_TMP_DIR="/tmp"\n'
  cat <<'WRAPPER_EOF'

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"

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

require_python3() {
  if ! command -v python3 >/dev/null 2>&1 || ! python3 -c "import ipaddress, sys" >/dev/null 2>&1; then
    echo "[cfc-sync-nginx][ERROR] python3 is required in PATH (${PATH}); refusing to proceed (fail-closed)." >&2
    exit 1
  fi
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
    if [ -e "${candidate}" ] || [ -L "${candidate}" ]; then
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

stage_source_no_toctou() {
  local raw_src="$1"
  local dst_path="$2"

  python3 - "${raw_src}" "${dst_path}" "${SITE_ROOT}" "${ALLOWED_TMP_DIR}" <<'PYSTAGE'
import errno
import os
import stat
import sys
import tempfile

raw_src, dst_path, site_root, tmp_root = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4]

def fail(msg):
    sys.stderr.write(f"[cfc-sync-nginx][ERROR] {msg}\n")
    sys.exit(1)

if not raw_src or "\x00" in raw_src:
    fail("Invalid empty or null-byte source config path.")

if not raw_src.startswith("/") or raw_src.endswith("/"):
    fail(f"Source config must be a '/'-rooted absolute file path: {raw_src}")

raw_segments = raw_src.split("/")[1:]
if not raw_segments:
    fail(f"Source config path cannot be root directory: {raw_src}")

for seg in raw_segments:
    if seg == "":
        fail(f"Refusing source config path with empty '//' segment: {raw_src}")
    if seg in (".", ".."):
        fail(f"Refusing source config path with '.' or '..' segment: {raw_src}")

def split_allowed_root(root_path):
    if not root_path or not root_path.startswith("/"):
        fail(f"Configured allowed root must start with '/': {root_path}")
    segs = [s for s in root_path.split("/")[1:] if s]
    if not segs or any(s in (".", "..") for s in segs):
        fail(f"Invalid configured allowed root: {root_path}")
    return segs

allowed_prefixes = [split_allowed_root(site_root), split_allowed_root(tmp_root)]
if not any(
    len(raw_segments) > len(pref) and raw_segments[: len(pref)] == pref
    for pref in allowed_prefixes
):
    fail(f"Refusing source outside allowed directories ({site_root}, {tmp_root}): {raw_src}")

MAX_BYTES = 262144

if os.name == "posix":
    if not hasattr(os, "O_NOFOLLOW") or not hasattr(os, "O_DIRECTORY"):
        fail("POSIX runtime lacks O_NOFOLLOW or O_DIRECTORY; refusing to stage (fail-closed).")

    dir_flags = os.O_RDONLY | os.O_DIRECTORY | os.O_NOFOLLOW
    if hasattr(os, "O_CLOEXEC"):
        dir_flags |= os.O_CLOEXEC
    file_flags = os.O_RDONLY | os.O_NOFOLLOW
    if hasattr(os, "O_CLOEXEC"):
        file_flags |= os.O_CLOEXEC

    symlink_errnos = {
        errno.ELOOP,
        errno.ENOTDIR,
        getattr(errno, "EMLINK", -1),
        getattr(errno, "EFTYPE", -1),
    }

    cur_fd = os.open("/", os.O_RDONLY | os.O_DIRECTORY)
    file_fd = None
    try:
        for seg in raw_segments[:-1]:
            try:
                next_fd = os.open(seg, dir_flags, dir_fd=cur_fd)
            except OSError as exc:
                if exc.errno in symlink_errnos:
                    fail(f"Refusing symlink source config (intermediate symlink/non-dir '{seg}'): {raw_src}")
                fail(f"Failed to traverse directory '{seg}' safely: {exc}")
            os.close(cur_fd)
            cur_fd = next_fd

        leaf = raw_segments[-1]
        try:
            file_fd = os.open(leaf, file_flags, dir_fd=cur_fd)
        except OSError as exc:
            if exc.errno in symlink_errnos:
                fail(f"Refusing symlink source config: {raw_src}")
            fail(f"Failed to open source safely (O_NOFOLLOW): {exc}")
    finally:
        os.close(cur_fd)

    try:
        st = os.fstat(file_fd)
        if not stat.S_ISREG(st.st_mode):
            fail(f"Source is not a regular file: {raw_src}")
        if st.st_size <= 0:
            fail(f"Source config is empty: {raw_src}")
        if st.st_size > MAX_BYTES:
            fail("Source config exceeds 256KB limit.")

        chunks = []
        total = 0
        while True:
            chunk = os.read(file_fd, 65536)
            if not chunk:
                break
            total += len(chunk)
            if total > MAX_BYTES:
                fail("Source config exceeded 256KB limit while reading.")
            chunks.append(chunk)
        data = b"".join(chunks)
        if not data:
            fail(f"Source config read 0 bytes: {raw_src}")
    finally:
        os.close(file_fd)

    out_flags = os.O_WRONLY | os.O_CREAT | os.O_TRUNC | os.O_NOFOLLOW
    out_fd = os.open(dst_path, out_flags, 0o600)
    try:
        os.fchmod(out_fd, 0o600)
        view = memoryview(data)
        written = 0
        while written < len(data):
            written += os.write(out_fd, view[written:])
    finally:
        os.close(out_fd)

elif os.name == "nt":
    def posix_to_win_parts(posix_path):
        segs = [s for s in posix_path.split("/")[1:] if s]
        if not segs:
            fail(f"Invalid path in Windows test sandbox: {posix_path}")
        if segs[0] == "tmp":
            base = os.path.abspath(tempfile.gettempdir())
            drv, tail = os.path.splitdrive(base)
            base_segs = [s for s in tail.replace("/", "\\").split("\\") if s]
            return drv + "\\", base_segs + segs[1:]
        if len(segs[0]) == 1 and segs[0].isalpha():
            return segs[0].upper() + ":\\", segs[1:]
        fail(f"Unmapped POSIX path in Windows test sandbox: {posix_path}")

    def is_win_link(st):
        if stat.S_ISLNK(st.st_mode):
            return True
        tag = getattr(st, "st_reparse_tag", 0)
        mount_tag = getattr(stat, "IO_REPARSE_TAG_MOUNT_POINT", -1)
        symlink_tag = getattr(stat, "IO_REPARSE_TAG_SYMLINK", -1)
        return tag != 0 and tag in (mount_tag, symlink_tag)

    drv_root, win_segs = posix_to_win_parts(raw_src)
    cur = drv_root
    for idx, seg in enumerate(win_segs):
        cur = os.path.join(cur, seg)
        try:
            st = os.lstat(cur)
        except OSError as exc:
            fail(f"Failed to lstat '{cur}': {exc}")
        if is_win_link(st):
            fail(f"Refusing symlink source config: {raw_src}")
        is_last = idx == len(win_segs) - 1
        if not is_last and not stat.S_ISDIR(st.st_mode):
            fail(f"Intermediate path component is not a directory: {cur}")
        if is_last:
            if not stat.S_ISREG(st.st_mode):
                fail(f"Source is not a regular file: {raw_src}")
            if st.st_size <= 0:
                fail(f"Source config is empty: {raw_src}")
            if st.st_size > MAX_BYTES:
                fail("Source config exceeds 256KB limit.")

    with open(cur, "rb") as f:
        data = f.read(MAX_BYTES + 1)
    if not data or len(data) > MAX_BYTES:
        fail("Source config empty or exceeds 256KB limit.")

    if dst_path.startswith("/"):
        dst_drv, dst_segs = posix_to_win_parts(dst_path)
        win_dst = os.path.join(dst_drv, *dst_segs)
    else:
        win_dst = dst_path
    with open(win_dst, "wb") as out:
        out.write(data)
else:
    fail(f"Unsupported OS runtime: {os.name}")
PYSTAGE
  chmod 0600 "${dst_path}"
}

validate_staged_nginx_conf() {
  local staged_path="$1"

  python3 - "${staged_path}" "${SITE_ROOT}" <<'PYVALIDATE'
import ipaddress
import os
import re
import sys
import tempfile

conf_path, site_root = sys.argv[1], sys.argv[2]
site_root = site_root.rstrip("/")

def reject(msg):
    sys.stderr.write(f"[cfc-sync-nginx][REJECTED] {msg}\n")
    sys.exit(1)

if os.name == "nt" and conf_path.startswith("/"):
    segs = [s for s in conf_path.split("/")[1:] if s]
    if segs and segs[0] == "tmp":
        conf_path = os.path.join(os.path.abspath(tempfile.gettempdir()), *segs[1:])
    elif segs and len(segs[0]) == 1 and segs[0].isalpha():
        conf_path = os.path.join(segs[0].upper() + ":\\", *segs[1:])

try:
    with open(conf_path, "r", encoding="utf-8", errors="strict") as f:
        text = f.read()
except UnicodeDecodeError:
    reject("Invalid UTF-8 byte sequence in Nginx config.")
except OSError as exc:
    reject(f"Unable to read staged Nginx config: {exc}")

for ch in text:
    code = ord(ch)
    if (code < 0x20 and ch not in ("\t", "\n", "\r")) or code == 0x7f:
        reject(f"Forbidden control character 0x{code:02x} in Nginx config.")

# Strict Nginx ngx_conf_read_token state machine (zero parser differential)
events = []
cur_tokens = []
buf = []
last_space = True
need_space = False
sharp_comment = False
s_quoted = False
d_quoted = False
i = 0
n = len(text)

while i < n:
    ch = text[i]

    if sharp_comment:
        if ch == "\n":
            sharp_comment = False
            last_space = True
        i += 1
        continue

    if s_quoted or d_quoted:
        if ch in ("\n", "\r", "\t"):
            reject("Raw newline/carriage-return/tab character inside quoted string.")
        if ch == "\\":
            if i + 1 >= n:
                reject("Unclosed quote with trailing backslash at EOF.")
            nxt = text[i + 1]
            if nxt == "0":
                reject("Forbidden \\0 escape sequence inside quoted string.")
            if nxt in ('"', "'", "\\"):
                buf.append(nxt)
            elif nxt == "t":
                buf.append("\t")
            elif nxt == "r":
                buf.append("\r")
            elif nxt == "n":
                buf.append("\n")
            else:
                buf.append("\\")
                buf.append(nxt)
            i += 2
            continue
        if (d_quoted and ch == '"') or (s_quoted and ch == "'"):
            cur_tokens.append(("".join(buf), True))
            buf = []
            s_quoted = False
            d_quoted = False
            need_space = True
            i += 1
            continue
        buf.append(ch)
        i += 1
        continue

    if need_space:
        if ch in (" ", "\t", "\r", "\n"):
            need_space = False
            last_space = True
            i += 1
            continue
        if ch == ";":
            need_space = False
            last_space = True
            if not cur_tokens:
                reject("Unexpected empty statement ';'.")
            events.append(("STMT", cur_tokens))
            cur_tokens = []
            i += 1
            continue
        if ch == "{":
            need_space = False
            last_space = True
            if not cur_tokens:
                reject("Unexpected '{' without directive.")
            events.append(("BLOCK_START", cur_tokens))
            cur_tokens = []
            i += 1
            continue
        if ch == "}":
            reject("Unexpected '}' immediately after quoted token (missing ';').")
        reject(f"Unexpected character {ch!r} immediately after closing quote (need_space).")

    if last_space:
        if ch in (" ", "\t", "\r", "\n"):
            i += 1
            continue
        if ch == "#":
            sharp_comment = True
            i += 1
            continue
        if ch == ";":
            if not cur_tokens:
                reject("Unexpected empty statement ';'.")
            events.append(("STMT", cur_tokens))
            cur_tokens = []
            i += 1
            continue
        if ch == "{":
            if not cur_tokens:
                reject("Unexpected '{' without directive.")
            events.append(("BLOCK_START", cur_tokens))
            cur_tokens = []
            i += 1
            continue
        if ch == "}":
            if cur_tokens:
                reject("Unexpected '}' before ';' in incomplete statement.")
            events.append(("BLOCK_END", None))
            i += 1
            continue
        if ch == '"':
            d_quoted = True
            last_space = False
            buf = []
            i += 1
            continue
        if ch == "'":
            s_quoted = True
            last_space = False
            buf = []
            i += 1
            continue
        last_space = False
        buf = []

    # Unquoted token body (last_space == False)
    if ch in (" ", "\t", "\r", "\n"):
        cur_tokens.append(("".join(buf), False))
        buf = []
        last_space = True
        i += 1
        continue
    if ch == ";":
        cur_tokens.append(("".join(buf), False))
        buf = []
        last_space = True
        events.append(("STMT", cur_tokens))
        cur_tokens = []
        i += 1
        continue
    if ch == "{":
        if buf and buf[-1] == "$":
            reject("Unquoted '${' variable expansion is forbidden; quote the argument.")
        cur_tokens.append(("".join(buf), False))
        buf = []
        last_space = True
        events.append(("BLOCK_START", cur_tokens))
        cur_tokens = []
        i += 1
        continue
    if ch == "}":
        reject("Unexpected unquoted '}' inside token.")
    if ch in ('"', "'"):
        reject(f"Mid-token quote character {ch!r} is forbidden.")
    if ch == "\\":
        if i + 1 >= n:
            reject("Trailing backslash at EOF.")
        nxt = text[i + 1]
        if nxt in ('"', "'"):
            reject("Escaped quote in unquoted token is forbidden.")
        if nxt in (" ", "\t", "\r", "\n", ";", "{", "}"):
            reject("Escaped delimiter or whitespace in unquoted token is forbidden.")
        if nxt == "0":
            reject("Forbidden \\0 escape sequence in token.")
        if nxt == "\\":
            buf.append("\\")
        elif nxt == "t":
            buf.append("\t")
        elif nxt == "r":
            buf.append("\r")
        elif nxt == "n":
            buf.append("\n")
        else:
            buf.append("\\")
            buf.append(nxt)
        i += 2
        continue

    buf.append(ch)
    i += 1

if s_quoted or d_quoted:
    reject("Unclosed quoted string at EOF.")
if buf or cur_tokens:
    reject("Incomplete statement at EOF (missing ';' or '}').")
if not events:
    reject("Nginx config contains no valid statements.")

def has_ctrl(s, allow_tab=False):
    for c in s:
        code = ord(c)
        if code == 0x7f:
            return True
        if code < 0x20 and not (allow_tab and c == "\t"):
            return True
    return False

VAR_RE = re.compile(r"^\$[A-Za-z0-9_]+$")
IDENT_RE = re.compile(r"^[A-Za-z0-9_-]+$")
HEADER_NAME_RE = re.compile(r"^[A-Za-z0-9-]+$")
LOG_PATH_RE = re.compile(r"^/var/log/nginx/creatorfeecalc-[A-Za-z0-9._-]+\.log$")
SSL_PATH_RE = re.compile(
    r"^(?:/etc/letsencrypt/live/(?:www\.)?creatorfeecalc\.com|/etc/ssl/creatorfeecalc)/([A-Za-z0-9._-]+)$"
)
LISTEN_ADDR_RE = re.compile(r"^(?:127\.0\.0\.1:[0-9]{1,5}|[0-9]{1,5}|\[::\]:[0-9]{1,5})$")
SIZE_RE = re.compile(r"^[0-9]+[kKmM]?$")

ALLOWED_ROOTS = {site_root, f"{site_root}/current"}
CERTBOT_WEBROOT = "/var/www/certbot"
ACME_LOCATION_ARGS = ["^~", "/.well-known/acme-challenge/"]
ALLOWED_PROXY_PASS = "http://127.0.0.1:18089/_waitlist_sink"
ERROR_LOG_LEVELS = {"debug", "info", "notice", "warn", "error", "crit", "alert", "emerg"}
HTTP_METHODS = {
    "GET", "HEAD", "POST", "PUT", "DELETE", "MKCOL", "COPY", "MOVE",
    "OPTIONS", "PROPFIND", "PROPPATCH", "LOCK", "UNLOCK", "PATCH",
}
LISTEN_FLAGS = {"ssl", "http2", "default_server", "reuseport"}

SERVER_ONLY_DIRECTIVES = {
    "listen",
    "http2",
    "server_name",
    "ssl_certificate",
    "ssl_certificate_key",
    "ssl_protocols",
    "ssl_ciphers",
    "ssl_prefer_server_ciphers",
    "ssl_session_cache",
    "ssl_session_timeout",
    "ssl_session_tickets",
}
SHARED_HTTP_DIRECTIVES = {
    "root",
    "index",
    "access_log",
    "error_log",
    "gzip",
    "gzip_vary",
    "gzip_min_length",
    "gzip_comp_level",
    "gzip_types",
    "add_header",
    "return",
    "deny",
    "allow",
    "limit_req",
    "limit_req_status",
    "client_max_body_size",
    "client_body_buffer_size",
    "proxy_pass_request_body",
    "proxy_set_header",
    "proxy_http_version",
    "try_files",
    "rewrite",
    "error_page",
    "expires",
    "default_type",
    "charset",
}
LOCATION_ONLY_DIRECTIVES = {
    "proxy_pass",
    "internal",
}
IF_ALLOWED_DIRECTIVES = {
    "return",
    "rewrite",
    "add_header",
    "access_log",
    "expires",
    "root",
}
LIMIT_EXCEPT_ALLOWED_DIRECTIVES = {
    "deny",
    "allow",
    "access_log",
}

block_stack = [("TOP", [])]

for ev_type, raw_tokens in events:
    ctx, ctx_args = block_stack[-1]

    if ev_type == "BLOCK_END":
        if len(block_stack) <= 1:
            reject("Unmatched closing brace '}'.")
        block_stack.pop()
        continue

    directive, dir_quoted = raw_tokens[0]
    args = [tok for tok, _ in raw_tokens[1:]]

    if directive == "":
        reject("Empty directive or key token.")
    if has_ctrl(directive):
        reject("Control character detected in directive or key.")
    if ctx != "map" and dir_quoted:
        reject(f"Quoted directive name is forbidden: {directive!r}")

    if ctx == "TOP" and ev_type == "STMT" and directive == "log_format":
        if not args or has_ctrl(args[0], allow_tab=False):
            reject("Invalid or control-char log_format name.")
        for idx_arg, a in enumerate(args[1:], start=1):
            allow_tab = not (idx_arg == 1 and a.startswith("escape="))
            if has_ctrl(a, allow_tab=allow_tab):
                reject("Forbidden control character in log_format argument.")
    else:
        for a in args:
            if has_ctrl(a, allow_tab=False):
                reject(f"Forbidden control character in argument of '{directive}'.")

    # 1. TOP context (http sub-config root)
    if ctx == "TOP":
        if ev_type == "BLOCK_START":
            if directive == "geo":
                if len(args) not in (1, 2) or not all(VAR_RE.fullmatch(a) for a in args):
                    reject(f"Invalid geo block header arguments: {args}")
                block_stack.append(("geo", args))
            elif directive == "map":
                if len(args) != 2 or args[0] == "" or not VAR_RE.fullmatch(args[1]):
                    reject(f"Invalid map block header arguments: {args}")
                block_stack.append(("map", args))
            elif directive == "server":
                if len(args) != 0:
                    reject(f"server block takes 0 arguments, got: {args}")
                block_stack.append(("server", args))
            else:
                reject(f"Block directive '{directive}' is not allowed at TOP context.")
        else:
            if any(a == "" for a in args):
                reject(f"Empty argument in TOP directive '{directive}'.")
            if directive == "limit_req_zone":
                if (
                    len(args) < 3
                    or not VAR_RE.fullmatch(args[0])
                    or not any(re.fullmatch(r"zone=[A-Za-z0-9_]+:[0-9]+[kKmM]", a) for a in args[1:])
                    or not any(re.fullmatch(r"rate=[0-9]+r/[sm]", a) for a in args[1:])
                ):
                    reject(f"Invalid limit_req_zone arguments: {args}")
            elif directive == "log_format":
                if len(args) < 2 or not IDENT_RE.fullmatch(args[0]):
                    reject(f"Invalid log_format arguments: {args}")
                if args[1].startswith("escape="):
                    if args[1] not in ("escape=default", "escape=json", "escape=none") or len(args) < 3:
                        reject(f"Invalid log_format escape specification: {args}")
            else:
                reject(f"Directive '{directive}' is not in TOP allowlist.")
        continue

    # 2. geo block context
    if ctx == "geo":
        if ev_type != "STMT":
            reject(f"Nested blocks are forbidden inside geo: '{directive}'.")
        if directive.lower() in ("include", "ranges", "proxies", "proxy_recursive", "delete"):
            reject(f"Forbidden geo keyword: '{directive}'.")
        if len(args) != 1 or args[0] not in ("0", "1"):
            reject(f"geo entry '{directive}' must map strictly to '0' or '1', got: {args}")
        if directive != "default":
            try:
                ipaddress.ip_network(directive, strict=False)
            except ValueError:
                reject(f"Invalid IPv4/IPv6 address or CIDR in geo block: '{directive}'.")
        continue

    # 3. map block context
    if ctx == "map":
        if ev_type != "STMT":
            reject(f"Nested blocks are forbidden inside map: '{directive}'.")
        if directive.lower() in ("include", "volatile", "hostnames"):
            reject(f"Forbidden map directive/modifier: '{directive}'.")
        if len(args) != 1 or args[0] == "":
            reject(f"map entry '{directive}' must have exactly 1 non-empty target value, got: {args}")
        continue

    # 4. server / location / limit_except / if contexts
    if ev_type == "BLOCK_START":
        if any(a == "" for a in args):
            reject(f"Empty argument in block header '{directive}'.")
        if directive == "location":
            if ctx not in ("server", "location"):
                reject(f"'location' block is not allowed inside '{ctx}'.")
            if len(args) == 1:
                if not (args[0].startswith("/") or args[0].startswith("@")):
                    reject(f"Invalid location prefix: {args}")
            elif len(args) == 2:
                if args[0] not in ("=", "~", "~*", "^~"):
                    reject(f"Invalid location modifier: {args}")
            else:
                reject(f"Invalid location argument count: {args}")
            block_stack.append(("location", args))
        elif directive == "if":
            if ctx not in ("server", "location"):
                reject(f"'if' block is not allowed inside '{ctx}'.")
            if len(args) < 1 or not args[0].startswith("(") or not args[-1].endswith(")"):
                reject(f"Invalid 'if' condition syntax: {args}")
            block_stack.append(("if", args))
        elif directive == "limit_except":
            if ctx != "location":
                reject(f"'limit_except' block is only allowed inside 'location', not '{ctx}'.")
            if len(args) < 1 or not all(m in HTTP_METHODS for m in args):
                reject(f"Invalid HTTP methods in limit_except: {args}")
            block_stack.append(("limit_except", args))
        else:
            reject(f"Block directive '{directive}' is not allowed inside '{ctx}'.")
        continue

    # Statement inside server / location / limit_except / if
    if any(a == "" for a in args):
        reject(f"Empty string argument is forbidden in '{directive}'.")

    if ctx == "server":
        allowed = SERVER_ONLY_DIRECTIVES | SHARED_HTTP_DIRECTIVES
    elif ctx == "location":
        allowed = SHARED_HTTP_DIRECTIVES | LOCATION_ONLY_DIRECTIVES
    elif ctx == "if":
        allowed = IF_ALLOWED_DIRECTIVES
    elif ctx == "limit_except":
        allowed = LIMIT_EXCEPT_ALLOWED_DIRECTIVES
    else:
        allowed = set()

    if directive not in allowed:
        reject(f"Directive '{directive}' is not allowed in '{ctx}' context.")

    # Sensitive directive argument allowlists
    if directive == "root":
        allowed_roots = set(ALLOWED_ROOTS)
        if ctx == "location" and ctx_args == ACME_LOCATION_ARGS:
            allowed_roots.add(CERTBOT_WEBROOT)
        if len(args) != 1 or ".." in args[0] or args[0] not in allowed_roots:
            reject(f"root target not in allowlist ({sorted(allowed_roots)}): {args}")

    elif directive == "access_log":
        if args == ["off"]:
            pass
        elif 1 <= len(args) <= 2:
            if ".." in args[0] or not LOG_PATH_RE.fullmatch(args[0]):
                reject(f"access_log path not in allowlist: {args[0]}")
            if len(args) == 2 and not IDENT_RE.fullmatch(args[1]):
                reject(f"Invalid access_log format identifier: {args[1]}")
        else:
            reject(f"Invalid access_log arguments: {args}")

    elif directive == "error_log":
        if not (1 <= len(args) <= 2):
            reject(f"Invalid error_log arguments: {args}")
        if ".." in args[0] or not LOG_PATH_RE.fullmatch(args[0]):
            reject(f"error_log path not in allowlist: {args[0]}")
        if len(args) == 2 and args[1] not in ERROR_LOG_LEVELS:
            reject(f"Invalid error_log level: {args[1]}")

    elif directive in ("ssl_certificate", "ssl_certificate_key"):
        if len(args) != 1 or ".." in args[0]:
            reject(f"Invalid {directive} arguments: {args}")
        m = SSL_PATH_RE.fullmatch(args[0])
        if not m or m.group(1) in (".", ".."):
            reject(f"{directive} path not in allowlist: {args[0]}")

    elif directive == "proxy_pass":
        if len(args) != 1 or args[0] != ALLOWED_PROXY_PASS:
            reject(f"proxy_pass target not in allowlist ({ALLOWED_PROXY_PASS}): {args}")

    elif directive == "listen":
        if not (1 <= len(args) <= 4) or not LISTEN_ADDR_RE.fullmatch(args[0]):
            reject(f"listen address not in allowlist: {args}")
        if not all(flag in LISTEN_FLAGS for flag in args[1:]):
            reject(f"listen flags not in allowlist: {args[1:]}")

    elif directive == "internal":
        if len(args) != 0:
            reject(f"internal takes 0 arguments, got: {args}")

    elif directive == "add_header":
        if len(args) not in (2, 3) or not HEADER_NAME_RE.fullmatch(args[0]):
            reject(f"Invalid add_header arguments: {args}")
        if len(args) == 3 and args[2] != "always":
            reject(f"Invalid add_header third argument: {args[2]}")

    elif directive in ("http2", "ssl_prefer_server_ciphers", "ssl_session_tickets", "gzip", "gzip_vary", "proxy_pass_request_body"):
        if len(args) != 1 or args[0] not in ("on", "off"):
            reject(f"Directive '{directive}' requires 'on' or 'off', got: {args}")

    elif directive in ("client_max_body_size", "client_body_buffer_size"):
        if len(args) != 1 or not SIZE_RE.fullmatch(args[0]):
            reject(f"Invalid size argument for '{directive}': {args}")

    elif directive in ("try_files", "error_page", "index"):
        if len(args) < 1 or any(".." in a for a in args):
            reject(f"Path traversal '..' or empty args in '{directive}': {args}")
        if directive in ("try_files", "error_page") and len(args) < 2:
            reject(f"Directive '{directive}' requires at least 2 arguments: {args}")

    elif len(args) < 1:
        reject(f"Directive '{directive}' missing required arguments.")

if len(block_stack) != 1:
    reject(f"Unclosed block(s) at EOF: {[b[0] for b in block_stack[1:]]}")
PYVALIDATE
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
    require_python3
    src_conf="$2"
    if [ -z "${src_conf}" ]; then
      echo "[cfc-sync-nginx][ERROR] Source config path cannot be empty." >&2
      exit 1
    fi

    # Ensure root-only backup/staging dir exists (mode 0700)
    mkdir -p "${BACKUP_DIR}"
    chmod 0700 "${BACKUP_DIR}"

    # Eliminate TOCTOU (including intermediate directory symlink swaps):
    # PYSTAGE walks from '/' via dir_fd + O_DIRECTORY | O_NOFOLLOW into a root-owned 0600 temp file;
    # all subsequent validation and installation read ONLY STAGED_CONF.
    STAGED_CONF="$(mktemp "${BACKUP_DIR}/.staged-conf.XXXXXX")"
    chmod 0600 "${STAGED_CONF}"
    stage_source_no_toctou "${src_conf}" "${STAGED_CONF}"

    # Strict ngx_conf_read_token state-machine + context-aware default-deny allowlist validation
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
    orig_mode="0644"
    created_new=0
    if [ -f "${target_conf}" ]; then
      detected_mode="$(stat -c '%a' "${target_conf}" 2>/dev/null || true)"
      if printf '%s' "${detected_mode}" | grep -Eq '^[0-7]{3,4}$'; then
        if [ "${#detected_mode}" -eq 3 ]; then
          orig_mode="0${detected_mode}"
        else
          orig_mode="${detected_mode}"
        fi
      fi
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
    chmod 0644 "${target_conf}"

    enabled_link="${NGINX_ETC_DIR}/sites-enabled/creatorfeecalc.conf"
    created_enabled_link=0
    if [ "${target_conf}" = "${NGINX_ETC_DIR}/sites-available/creatorfeecalc.conf" ] \
      && [ -d "${NGINX_ETC_DIR}/sites-enabled" ] \
      && [ ! -e "${enabled_link}" ] \
      && [ ! -L "${enabled_link}" ]; then
      ln -sfn "${NGINX_ETC_DIR}/sites-available/creatorfeecalc.conf" "${enabled_link}"
      created_enabled_link=1
    fi

    rollback_install() {
      if [ -n "${backup_conf}" ] && [ -f "${backup_conf}" ]; then
        if [ "$(id -u)" -eq 0 ]; then
          install -m "${orig_mode}" -o root -g root "${backup_conf}" "${target_conf}"
        else
          install -m "${orig_mode}" "${backup_conf}" "${target_conf}"
        fi
        chmod "${orig_mode}" "${target_conf}"
      elif [ "${created_new}" -eq 1 ]; then
        rm -f "${target_conf}"
      fi
      if [ "${created_enabled_link}" -eq 1 ]; then
        rm -f "${enabled_link}"
      fi
    }

    if ! nginx -t; then
      rollback_install
      echo "[cfc-sync-nginx][ERROR] nginx -t failed; rolled back ${target_conf} (backup=${backup_conf:-none})." >&2
      exit 1
    fi

    if ! reload_nginx_service; then
      rollback_install
      if [ -n "${backup_conf}" ] && [ -f "${backup_conf}" ]; then
        nginx -t >/dev/null 2>&1 && reload_nginx_service >/dev/null 2>&1 || true
      fi
      echo "[cfc-sync-nginx][ERROR] nginx reload failed; rolled back ${target_conf} (backup=${backup_conf:-none})." >&2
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
