#!/usr/bin/env bash
# CreatorFeeCalc one-time idempotent Tencent Cloud VPS deploy-user provisioning.
# Run once as root (or via full admin sudo):
#   sudo bash deploy/provision-deploy-user.sh
#
# What this script does (100% idempotent, preserves existing live files):
#   1. Creates restricted `deploy` system account (password login disabled, /bin/bash shell).
#   2. Initializes /var/www/creatorfeecalc (keeping any existing flat files intact, owned by
#      deploy:www-data, dirs 755 / files 644) and /var/log/nginx/creatorfeecalc-*.log (www-data:adm 640).
#   3. Installs root:root 0755 controlled wrapper /usr/local/sbin/cfc-sync-nginx supporting ONLY
#      `--reload` (alias `--reload-only`) and `--install <source_conf>` with strict path/symlink
#      validation and automatic rollback on `nginx -t` failure.
#   4. Installs visudo-validated /etc/sudoers.d/creatorfeecalc-deploy (0440) granting `deploy`
#      NOPASSWD ONLY for /usr/local/sbin/cfc-sync-nginx (zero arbitrary file overwrite risk).
#   5. Generates dedicated ed25519 SSH keypair (~deploy/.ssh/github_actions_creatorfeecalc) if
#      absent and idempotently authorizes its public key in ~deploy/.ssh/authorized_keys.
#   6. Prints ready-to-paste GitHub Actions Secrets values (DEPLOY_HOST, DEPLOY_USER, DEPLOY_SSH_KEY).
set -euo pipefail

DEPLOY_USER="${DEPLOY_USER:-deploy}"
SITE_ROOT="${SITE_ROOT:-/var/www/creatorfeecalc}"
LOG_DIR="${LOG_DIR:-/var/log/nginx}"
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
# 1. Create restricted deploy user (password login disabled, /bin/bash shell)
# ---------------------------------------------------------------------------
if id -u "${DEPLOY_USER}" >/dev/null 2>&1; then
  log "Deploy user '${DEPLOY_USER}' already exists; ensuring /bin/bash shell and locked password..."
  usermod -s /bin/bash "${DEPLOY_USER}" || true
else
  log "Creating restricted deploy user '${DEPLOY_USER}'..."
  useradd --create-home --shell /bin/bash --comment "CreatorFeeCalc Automated Deploy" "${DEPLOY_USER}"
fi

# Disable password login while keeping SSH key authentication active
passwd -l "${DEPLOY_USER}" >/dev/null 2>&1 || usermod -L "${DEPLOY_USER}" >/dev/null 2>&1 || true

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
find "${SITE_ROOT}" -type f -exec chmod 644 {} +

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

# ---------------------------------------------------------------------------
# 3. Install root-owned controlled helper /usr/local/sbin/cfc-sync-nginx (0755)
# ---------------------------------------------------------------------------
log "Installing controlled Nginx sync wrapper at ${WRAPPER_PATH}..."
mkdir -p "$(dirname "${WRAPPER_PATH}")"

cat <<'WRAPPER_EOF' > "${WRAPPER_PATH}"
#!/usr/bin/env bash
# Controlled root-owned Nginx sync/reload wrapper for CreatorFeeCalc.
# Allowed actions ONLY:
#   cfc-sync-nginx --reload
#   cfc-sync-nginx --install <source_conf>
set -euo pipefail

export PATH="/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin"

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
    /etc/nginx/sites-available/creatorfeecalc.conf \
    /etc/nginx/sites-enabled/creatorfeecalc.conf \
    /etc/nginx/conf.d/creatorfeecalc.conf; do
    if [ -f "${candidate}" ]; then
      printf '%s' "${candidate}"
      return 0
    fi
  done

  if [ -d /etc/nginx/sites-available ]; then
    printf '%s' "/etc/nginx/sites-available/creatorfeecalc.conf"
  else
    printf '%s' "/etc/nginx/conf.d/creatorfeecalc.conf"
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
      /tmp/creatorfeecalc-release-*/*|/var/www/creatorfeecalc/*)
        ;;
      *)
        echo "[cfc-sync-nginx][ERROR] Refusing source outside allowed release/site directories: ${real_src}" >&2
        exit 1
        ;;
    esac

    target_conf="$(detect_target_conf)"
    if [ -L "${target_conf}" ]; then
      target_conf="$(readlink -f "${target_conf}")"
    fi
    case "${target_conf}" in
      /etc/nginx/*)
        ;;
      *)
        echo "[cfc-sync-nginx][ERROR] Refusing target outside /etc/nginx: ${target_conf}" >&2
        exit 1
        ;;
    esac

    backup_conf=""
    created_new=0
    if [ -f "${target_conf}" ]; then
      backup_conf="${target_conf}.bak.cfc-$(date -u +%Y%m%dT%H%M%SZ)"
      cp -a "${target_conf}" "${backup_conf}"
    else
      created_new=1
    fi

    install -m 0644 -o root -g root "${real_src}" "${target_conf}"

    if [ "${target_conf}" = "/etc/nginx/sites-available/creatorfeecalc.conf" ] && [ -d /etc/nginx/sites-enabled ] && [ ! -e /etc/nginx/sites-enabled/creatorfeecalc.conf ]; then
      ln -sfn /etc/nginx/sites-available/creatorfeecalc.conf /etc/nginx/sites-enabled/creatorfeecalc.conf
    fi

    if ! nginx -t; then
      if [ -n "${backup_conf}" ] && [ -f "${backup_conf}" ]; then
        cp -a "${backup_conf}" "${target_conf}"
      elif [ "${created_new}" -eq 1 ]; then
        rm -f "${target_conf}"
      fi
      echo "[cfc-sync-nginx][ERROR] nginx -t failed; restored previous config." >&2
      exit 1
    fi

    if ! reload_nginx_service; then
      if [ -n "${backup_conf}" ] && [ -f "${backup_conf}" ]; then
        cp -a "${backup_conf}" "${target_conf}"
        nginx -t >/dev/null 2>&1 && reload_nginx_service >/dev/null 2>&1 || true
      fi
      echo "[cfc-sync-nginx][ERROR] nginx reload failed; restored previous config." >&2
      exit 1
    fi
    ;;
  *)
    usage
    ;;
esac
WRAPPER_EOF

chown root:root "${WRAPPER_PATH}"
chmod 0755 "${WRAPPER_PATH}"

# ---------------------------------------------------------------------------
# 4. Install least-privilege sudoers rule and validate strictly with visudo -cf
# ---------------------------------------------------------------------------
log "Writing least-privilege sudoers file ${SUDOERS_FILE}..."
if ! command -v visudo >/dev/null 2>&1; then
  die "visudo not found; install sudo package before configuring sudoers."
fi

mkdir -p "$(dirname "${SUDOERS_FILE}")"
TMP_SUDOERS="$(mktemp)"
trap 'rm -f "${TMP_SUDOERS}"' EXIT

cat <<EOF > "${TMP_SUDOERS}"
# Managed by CreatorFeeCalc deploy/provision-deploy-user.sh
# Least-privilege sudoers: allow ONLY the root-owned controlled Nginx sync wrapper.
Defaults:${DEPLOY_USER} !requiretty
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

if [ ! -f "${KEY_PATH}" ]; then
  log "Generating dedicated ed25519 SSH deploy key at ${KEY_PATH}..."
  ssh-keygen -t ed25519 -N "" -C "github-actions-creatorfeecalc@${DEPLOY_USER}" -f "${KEY_PATH}" >/dev/null
else
  log "SSH deploy key already exists at ${KEY_PATH}; reusing existing keypair."
fi

chown "${DEPLOY_USER}:${DEPLOY_GROUP}" "${KEY_PATH}" "${PUB_PATH}"
chmod 600 "${KEY_PATH}"
chmod 644 "${PUB_PATH}"

touch "${AUTH_KEYS}"
PUB_KEY_CONTENT="$(cat "${PUB_PATH}")"
if ! grep -qxF "${PUB_KEY_CONTENT}" "${AUTH_KEYS}"; then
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
   Copy the ENTIRE block below (including BEGIN/END lines):
------------------------------------------------------------------------
$(cat "${KEY_PATH}")
------------------------------------------------------------------------

Optional secrets:
  - DEPLOY_PORT           (SSH port, default: 22)
  - CF_ZONE_ID            (Cloudflare Zone ID for Stage 4 edge cache purge)
  - CF_CACHE_PURGE_TOKEN  (Cloudflare API Token with Zone -> Cache Purge permission)

SECURITY REMINDER:
  Never commit the private key above to Git!
========================================================================
EOF
