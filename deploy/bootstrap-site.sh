#!/usr/bin/env bash
# CreatorFeeCalc first-time site bootstrap (idempotent, safe to re-run).
# Initializes the standardized atomic deployment layout on Tencent Cloud VPS:
#   /var/www/creatorfeecalc/releases/
#   /var/www/creatorfeecalc/shared/
#   /var/www/creatorfeecalc/current -> releases/<git-sha>
set -euo pipefail

SITE_ROOT="${SITE_ROOT:-/var/www/creatorfeecalc}"
LOG_DIR="${LOG_DIR:-/var/log/nginx}"
NGINX_USER="${NGINX_USER:-}"
NGINX_GROUP="${NGINX_GROUP:-}"

log() {
  printf '[bootstrap] %s\n' "$*"
}

detect_nginx_owner() {
  if [ -n "${NGINX_USER}" ]; then
    return 0
  fi
  if id -u www-data >/dev/null 2>&1; then
    NGINX_USER="www-data"
    NGINX_GROUP="${NGINX_GROUP:-adm}"
  elif id -u nginx >/dev/null 2>&1; then
    NGINX_USER="nginx"
    NGINX_GROUP="${NGINX_GROUP:-nginx}"
  else
    NGINX_USER=""
    NGINX_GROUP=""
  fi
}

log "Ensuring atomic directory layout under ${SITE_ROOT}..."
mkdir -p "${SITE_ROOT}/releases" "${SITE_ROOT}/shared" "${SITE_ROOT}/.well-known/acme-challenge"
chmod 755 "${SITE_ROOT}" "${SITE_ROOT}/releases" "${SITE_ROOT}/shared" 2>/dev/null || true

detect_nginx_owner

NGINX_LOG_FILES=(
  creatorfeecalc-access.log
  creatorfeecalc-error.log
  creatorfeecalc-events.log
  creatorfeecalc-waitlist.log
)

if [ "$(id -u)" -eq 0 ]; then
  mkdir -p "${LOG_DIR}"
  for logfile in "${NGINX_LOG_FILES[@]}"; do
    touch "${LOG_DIR}/${logfile}"
    chmod 640 "${LOG_DIR}/${logfile}" 2>/dev/null || chmod 644 "${LOG_DIR}/${logfile}" || true
    if [ -n "${NGINX_USER}" ]; then
      if [ -n "${NGINX_GROUP}" ] && getent group "${NGINX_GROUP}" >/dev/null 2>&1; then
        chown "${NGINX_USER}:${NGINX_GROUP}" "${LOG_DIR}/${logfile}" || true
      else
        chown "${NGINX_USER}" "${LOG_DIR}/${logfile}" || true
      fi
    fi
  done
  log "Verified Nginx log files in ${LOG_DIR}"
else
  missing_logs=()
  created_logs=0
  for logfile in "${NGINX_LOG_FILES[@]}"; do
    log_path="${LOG_DIR}/${logfile}"
    if [ -e "${log_path}" ]; then
      continue
    fi
    if [ -d "${LOG_DIR}" ] && [ -w "${LOG_DIR}" ]; then
      touch "${log_path}"
      chmod 640 "${log_path}" 2>/dev/null || chmod 644 "${log_path}" || true
      created_logs=$((created_logs + 1))
    else
      missing_logs+=("${logfile}")
    fi
  done

  if [ "${#missing_logs[@]}" -gt 0 ]; then
    log "WARN: Non-root user lacks write permission to ${LOG_DIR} for missing log(s): ${missing_logs[*]}. Run 'sudo bash deploy/provision-deploy-user.sh' once as root to initialize Nginx logs; skipping safely."
  elif [ "${created_logs}" -gt 0 ]; then
    log "Created ${created_logs} Nginx log file(s) in writable ${LOG_DIR}."
  else
    log "Verified existing Nginx log files in ${LOG_DIR} (non-root mode)."
  fi
fi

for cmd in curl tar; do
  if ! command -v "${cmd}" >/dev/null 2>&1; then
    echo "[bootstrap][error] Missing required command: ${cmd}" >&2
    exit 1
  fi
done

if command -v python3 >/dev/null 2>&1 || command -v python >/dev/null 2>&1; then
  log "Python runtime detected for lossless shared JSON merging and smoke validation."
else
  echo "[bootstrap][warn] python3 not found; install python3 for forward-compatible shared JSON merging." >&2
fi

if [ -L "${SITE_ROOT}/current" ]; then
  log "Active release symlink: ${SITE_ROOT}/current -> $(readlink "${SITE_ROOT}/current")"
else
  log "No current symlink yet; atomic-release.sh will migrate any legacy files and create current on first release."
fi

log "Bootstrap complete."
