#!/usr/bin/env bash
# CreatorFeeCalc standardized 4-stage atomic release script for Tencent Cloud VPS.
# Usage:
#   deploy/atomic-release.sh <artifact_tar_gz_or_dir> [release_sha]
#
# Environment overrides (production defaults):
#   SITE_ROOT         /var/www/creatorfeecalc
#   SITE_HOST         www.creatorfeecalc.com
#   SMOKE_SCHEME      https          (use http when probing an HTTP-only origin or local test server)
#   SMOKE_HOST        127.0.0.1
#   SMOKE_PORT        443
#   KEEP_RELEASES     5
#   NGINX_CONF_PATH      ""                            (auto-detects /etc/nginx/{sites-available,sites-enabled,conf.d}/creatorfeecalc.conf)
#   NGINX_CONF_SOURCE    ""                            (auto-detects bundled deploy/nginx/creatorfeecalc.conf)
#   NGINX_SYNC_WRAPPER   /usr/local/sbin/cfc-sync-nginx (root-owned least-privilege Nginx sync wrapper)
#   CFC_NGINX_BACKUP_DIR /var/backups/cfc-nginx        (dedicated off-tree Nginx backup dir; never pollutes sites-enabled/)
#   NEEDSRADAR_API    /opt/needsradar/current/engine/personal_api.py
#   NEEDSRADAR_DB     /root/projects/demand-radar-research/radar_database.db
set -euo pipefail

ARTIFACT_PATH="${1:-${RELEASE_ARTIFACT:-}}"
RELEASE_SHA="${2:-${RELEASE_SHA:-$(date -u +%Y%m%dT%H%M%SZ)}}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

SITE_ROOT="${SITE_ROOT:-/var/www/creatorfeecalc}"
SITE_ROOT="${SITE_ROOT%/}"
[ -n "${SITE_ROOT}" ] || SITE_ROOT="/var/www/creatorfeecalc"
RELEASES_DIR="${SITE_ROOT}/releases"
SHARED_DIR="${SITE_ROOT}/shared"
CURRENT_LINK="${SITE_ROOT}/current"

SITE_HOST="${SITE_HOST:-www.creatorfeecalc.com}"
SMOKE_SCHEME="${SMOKE_SCHEME:-https}"
SMOKE_HOST="${SMOKE_HOST:-127.0.0.1}"
SMOKE_PORT="${SMOKE_PORT:-443}"
KEEP_RELEASES="${KEEP_RELEASES:-5}"

NGINX_CONF_PATH="${NGINX_CONF_PATH:-}"
NGINX_CONF_SOURCE="${NGINX_CONF_SOURCE:-}"
NGINX_SYNC_WRAPPER="${NGINX_SYNC_WRAPPER:-/usr/local/sbin/cfc-sync-nginx}"
CFC_NGINX_BACKUP_DIR="${CFC_NGINX_BACKUP_DIR:-/var/backups/cfc-nginx}"

NEEDSRADAR_API="${NEEDSRADAR_API:-/opt/needsradar/current/engine/personal_api.py}"
NEEDSRADAR_DB="${NEEDSRADAR_DB:-/root/projects/demand-radar-research/radar_database.db}"

# Persistent shared files symlinked into every release.
# Note: rates.json intentionally comes fresh from each release build so Git rate
# updates and verifiedAt are never locked by stale files; optional runtime overrides
# are supported via ${SHARED_DIR}/rates.override.json.
SHARED_PERSIST_FILES=("tracking.json" "ads.txt")

HAD_LEGACY_FLAT_FILES=0
NGINX_UPGRADED=0
NGINX_UPGRADED_VIA_WRAPPER=0
NGINX_TARGET_CONF=""
NGINX_ORIG_MODE="0644"
NGINX_BACKUP_FILE=""
NGINX_WRAPPER_BACKUP_FILE=""
NGINX_WRAPPER_STAGE_FILE=""

log() {
  printf '[atomic-release] %s\n' "$*"
}

die() {
  printf '[atomic-release][ERROR] %s\n' "$*" >&2
  exit 1
}

if [ -z "${ARTIFACT_PATH}" ]; then
  die "Usage: $0 <artifact_tar_gz_or_dir> [release_sha]"
fi

if [ ! -e "${ARTIFACT_PATH}" ]; then
  die "Artifact path does not exist: ${ARTIFACT_PATH}"
fi

# Sanitize release_sha to a safe directory component
SAFE_SHA="$(printf '%s' "${RELEASE_SHA}" | tr -cd 'A-Za-z0-9._-')"
if [ -z "${SAFE_SHA}" ]; then
  SAFE_SHA="release-$(date -u +%Y%m%dT%H%M%SZ)"
fi

PYTHON_BIN=""
if command -v python3 >/dev/null 2>&1 && python3 -c "import json" >/dev/null 2>&1; then
  PYTHON_BIN="python3"
elif command -v python >/dev/null 2>&1 && python -c "import json" >/dev/null 2>&1; then
  PYTHON_BIN="python"
fi

# Convert POSIX paths for native Windows Python when running under Git Bash / MSYS2
to_python_path() {
  if command -v cygpath >/dev/null 2>&1; then
    cygpath -w "$1"
  else
    printf '%s' "$1"
  fi
}

# ---------------------------------------------------------------------------
# Guard: CURRENT_LINK must never be a real directory/file (otherwise ln -sfn
# creates a symlink INSIDE the directory instead of replacing it).
# ---------------------------------------------------------------------------
ensure_current_is_symlink_slot() {
  if [ -e "${CURRENT_LINK}" ] && [ ! -L "${CURRENT_LINK}" ]; then
    local stray_ts stray_backup
    stray_ts="$(date -u +%Y%m%dT%H%M%SZ)"
    stray_backup="${RELEASES_DIR}/stray-current-backup-${stray_ts}"
    mkdir -p "${RELEASES_DIR}"
    mv "${CURRENT_LINK}" "${stray_backup}"
    log "WARN: ${CURRENT_LINK} was a non-symlink entry; moved safely to ${stray_backup}."
  fi
}

is_atomic_reserved_name() {
  case "$1" in
    .|..|releases|shared|current|.well-known|.deploy-staging-*|.deploy.lock|*.lock)
      return 0
      ;;
    *)
      return 1
      ;;
  esac
}

# ---------------------------------------------------------------------------
# Stage 1: Non-destructive lossless legacy flat-directory staging (ZERO mv!)
# Keeps top-level flat files intact until Stage 3 smoke + sentinel pass so
# live traffic on an old Nginx root never sees a 404 or broken rollback.
# ---------------------------------------------------------------------------
stage_legacy_flat_site() {
  mkdir -p "${SITE_ROOT}" "${RELEASES_DIR}" "${SHARED_DIR}"

  local legacy_items=()
  local entry base
  shopt -s nullglob dotglob
  for entry in "${SITE_ROOT}"/*; do
    base="$(basename "${entry}")"
    if is_atomic_reserved_name "${base}"; then
      continue
    fi
    legacy_items+=("${entry}")
  done
  shopt -u nullglob dotglob

  if [ "${#legacy_items[@]}" -eq 0 ]; then
    return 0
  fi

  HAD_LEGACY_FLAT_FILES=1
  log "Detected legacy flat files under ${SITE_ROOT} (${#legacy_items[@]} top-level items). Copying losslessly without touching live top-level files..."

  # 1a. Non-destructively rescue tracking.json (and ads.txt if present) via cp -a
  local cfg
  for cfg in "${SHARED_PERSIST_FILES[@]}"; do
    if [ -f "${SITE_ROOT}/${cfg}" ] && [ ! -L "${SITE_ROOT}/${cfg}" ] && [ ! -e "${SHARED_DIR}/${cfg}" ]; then
      cp -a "${SITE_ROOT}/${cfg}" "${SHARED_DIR}/${cfg}"
      log "Rescued legacy ${cfg} -> ${SHARED_DIR}/${cfg} (cp -a)"
    fi
  done

  # 1b. Non-destructively copy legacy static files into releases/legacy-pre-atomic-<ts>
  # (legacy rates.json stays inside this archive only; never written to shared/rates.json)
  local ts legacy_dir
  ts="$(date -u +%Y%m%dT%H%M%SZ)"
  legacy_dir="${RELEASES_DIR}/legacy-pre-atomic-${ts}"
  mkdir -p "${legacy_dir}"
  for entry in "${legacy_items[@]}"; do
    cp -a "${entry}" "${legacy_dir}/"
  done
  log "Archived legacy flat site copy to ${legacy_dir} (original flat files preserved until smoke passes)"

  # 1c. Mount shared symlinks inside the archived legacy release & establish initial current anchor
  for cfg in "${SHARED_PERSIST_FILES[@]}"; do
    if [ -f "${SHARED_DIR}/${cfg}" ]; then
      rm -f "${legacy_dir}/${cfg}"
      ln -sfn "../../shared/${cfg}" "${legacy_dir}/${cfg}"
    fi
  done

  ensure_current_is_symlink_slot
  if [ ! -L "${CURRENT_LINK}" ]; then
    ln -sfn "${legacy_dir}" "${CURRENT_LINK}"
    log "Initialized ${CURRENT_LINK} -> ${legacy_dir} (rollback anchor)"
  fi
}

cleanup_legacy_flat_files_after_smoke() {
  if [ "${HAD_LEGACY_FLAT_FILES}" -ne 1 ]; then
    return 0
  fi
  local entry base removed=0
  shopt -s nullglob dotglob
  for entry in "${SITE_ROOT}"/*; do
    base="$(basename "${entry}")"
    if is_atomic_reserved_name "${base}"; then
      continue
    fi
    rm -rf "${entry}"
    removed=$((removed + 1))
  done
  shopt -u nullglob dotglob
  log "Post-smoke cleanup removed ${removed} legacy flat top-level item(s) under ${SITE_ROOT}."
}

# ---------------------------------------------------------------------------
# Forward-compatible JSON merge for tracking.json:
# Fills newly added default keys while 100% preserving live existing values.
# ---------------------------------------------------------------------------
merge_shared_json() {
  local default_file="$1"
  local shared_file="$2"

  if [ -n "${PYTHON_BIN}" ]; then
    "${PYTHON_BIN}" - "$(to_python_path "${default_file}")" "$(to_python_path "${shared_file}")" <<'PYEOF'
import copy
import json
import os
import sys
import tempfile

default_path, shared_path = sys.argv[1], sys.argv[2]

with open(default_path, "r", encoding="utf-8") as f:
    defaults = json.load(f)

with open(shared_path, "r", encoding="utf-8") as f:
    existing = json.load(f)


def merge_preserve_existing(default_node, live_node):
    if isinstance(default_node, dict) and isinstance(live_node, dict):
        merged = copy.deepcopy(live_node)
        for key, def_val in default_node.items():
            if key not in merged:
                merged[key] = copy.deepcopy(def_val)
            elif isinstance(def_val, dict) and isinstance(merged[key], dict):
                merged[key] = merge_preserve_existing(def_val, merged[key])
            elif merged[key] is None and def_val is not None:
                merged[key] = copy.deepcopy(def_val)
        return merged
    return copy.deepcopy(live_node)


result = merge_preserve_existing(defaults, existing)

# Sync newly configured AdSense publisher defaults into unconfigured live tracking.json
# without overwriting any populated live adsenseClientId or operator kill-switch.
def_ads = defaults.get("ads") if isinstance(defaults, dict) else None
res_ads = result.get("ads") if isinstance(result, dict) else None
if isinstance(def_ads, dict) and isinstance(res_ads, dict):
    def_client = (def_ads.get("adsenseClientId") or "").strip() if isinstance(def_ads.get("adsenseClientId"), str) else ""
    live_client = (res_ads.get("adsenseClientId") or "").strip() if isinstance(res_ads.get("adsenseClientId"), str) else ""
    if def_client and not live_client:
        res_ads["adsenseClientId"] = def_client
        if def_ads.get("enabled") is True and res_ads.get("enabled") is False:
            res_ads["enabled"] = True

# Sync newly enabled external CMP default (e.g. Google Funding Choices GDPR CMP)
# into live tracking.json when release enables useExternalCmp=true and AdSense is active.
if isinstance(defaults, dict) and isinstance(result, dict):
    if defaults.get("useExternalCmp") is True and result.get("useExternalCmp") is False:
        if isinstance(res_ads, dict) and isinstance(res_ads.get("adsenseClientId"), str) and res_ads.get("adsenseClientId", "").strip():
            result["useExternalCmp"] = True

parent_dir = os.path.dirname(os.path.abspath(shared_path))
fd, tmp_path = tempfile.mkstemp(prefix=".merge-", suffix=".json", dir=parent_dir)
try:
    with os.fdopen(fd, "w", encoding="utf-8") as out:
        json.dump(result, out, indent=2, ensure_ascii=False)
        out.write("\n")
    try:
        st = os.stat(shared_path)
        os.chmod(tmp_path, st.st_mode)
    except OSError:
        pass
    os.replace(tmp_path, shared_path)
except Exception:
    if os.path.exists(tmp_path):
        os.unlink(tmp_path)
    raise
PYEOF
  elif command -v jq >/dev/null 2>&1; then
    local tmp_out="${shared_file}.merge.tmp"
    jq -s '
      def merge_preserve(d; l):
        if (d | type) == "object" and (l | type) == "object" then
          reduce (d | keys_unsorted[]) as $k (l;
            if has($k) then
              if (.[$k] | type) == "object" and (d[$k] | type) == "object" then
                .[$k] = merge_preserve(d[$k]; .[$k])
              else
                .
              end
            else
              .[$k] = d[$k]
            end
          )
        else
          l
        end;
      merge_preserve(.[0]; .[1])
      | if ((.[0].ads.adsenseClientId // "") != "" and ((.ads.adsenseClientId // "") == "")) then
          .ads.adsenseClientId = .[0].ads.adsenseClientId
          | if (.[0].ads.enabled == true and .ads.enabled == false) then .ads.enabled = true else . end
        else
          .
        end
      | if ((.[0].useExternalCmp == true) and (.useExternalCmp == false) and ((.ads.adsenseClientId // "") != "")) then
          .useExternalCmp = true
        else
          .
        end
    ' "${default_file}" "${shared_file}" > "${tmp_out}"
    mv -f "${tmp_out}" "${shared_file}"
  else
    log "WARN: Neither python3 nor jq found; keeping ${shared_file} unmodified."
  fi
}

# ---------------------------------------------------------------------------
# Forward-compatible ads.txt merge:
# Ensures every non-empty, non-comment authorized seller line from the release
# default ads.txt is present in shared/ads.txt while preserving live custom lines.
# ---------------------------------------------------------------------------
merge_shared_ads_txt() {
  local default_file="$1"
  local shared_file="$2"
  local added=0
  local raw_line line

  while IFS= read -r raw_line || [ -n "${raw_line}" ]; do
    line="$(printf '%s' "${raw_line}" | tr -d '\r' | sed -e 's/^[[:space:]]*//' -e 's/[[:space:]]*$//')"
    if [ -z "${line}" ] || [ "${line#\#}" != "${line}" ]; then
      continue
    fi
    if ! grep -Fqx "${line}" "${shared_file}" 2>/dev/null; then
      if [ -s "${shared_file}" ] && [ -n "$(tail -c 1 "${shared_file}" 2>/dev/null || true)" ]; then
        printf '\n' >> "${shared_file}"
      fi
      printf '%s\n' "${line}" >> "${shared_file}"
      added=$((added + 1))
    fi
  done < "${default_file}"

  if [ "${added}" -gt 0 ]; then
    log "Synced ${added} authorized seller line(s) into ${shared_file} (existing live entries preserved)."
  else
    log "Preserved existing ${shared_file} (all release entries already present)."
  fi
}

# ---------------------------------------------------------------------------
# Optional rates override overlay: applies shared/rates.override.json on top
# of the fresh release rates.json (override keys take precedence; all other
# rates & verifiedAt stay up to date from the new release build).
# ---------------------------------------------------------------------------
apply_rates_override() {
  local release_rates="$1"
  local override_file="$2"

  if [ -n "${PYTHON_BIN}" ]; then
    "${PYTHON_BIN}" - "$(to_python_path "${release_rates}")" "$(to_python_path "${override_file}")" <<'PYOVERRIDE'
import copy
import json
import os
import sys
import tempfile

release_path, override_path = sys.argv[1], sys.argv[2]

with open(release_path, "r", encoding="utf-8") as f:
    base = json.load(f)

with open(override_path, "r", encoding="utf-8") as f:
    override = json.load(f)


def deep_overlay(base_node, over_node):
    if isinstance(base_node, dict) and isinstance(over_node, dict):
        merged = copy.deepcopy(base_node)
        for key, over_val in over_node.items():
            if key in merged and isinstance(merged[key], dict) and isinstance(over_val, dict):
                merged[key] = deep_overlay(merged[key], over_val)
            else:
                merged[key] = copy.deepcopy(over_val)
        return merged
    return copy.deepcopy(over_node)


result = deep_overlay(base, override)

parent_dir = os.path.dirname(os.path.abspath(release_path))
fd, tmp_path = tempfile.mkstemp(prefix=".rates-overlay-", suffix=".json", dir=parent_dir)
try:
    with os.fdopen(fd, "w", encoding="utf-8") as out:
        json.dump(result, out, indent=2, ensure_ascii=False)
        out.write("\n")
    try:
        st = os.stat(release_path)
        os.chmod(tmp_path, st.st_mode)
    except OSError:
        pass
    os.replace(tmp_path, release_path)
except Exception:
    if os.path.exists(tmp_path):
        os.unlink(tmp_path)
    raise
PYOVERRIDE
  elif command -v jq >/dev/null 2>&1; then
    local tmp_out="${release_rates}.override.tmp"
    jq -s '.[0] * .[1]' "${release_rates}" "${override_file}" > "${tmp_out}"
    mv -f "${tmp_out}" "${release_rates}"
  else
    log "WARN: Neither python3 nor jq found; skipping ${override_file} overlay."
  fi
}

# ---------------------------------------------------------------------------
# Nginx auto-detection and smooth root upgrade (legacy SITE_ROOT -> SITE_ROOT/current)
# Prefers root-owned controlled wrapper (/usr/local/sbin/cfc-sync-nginx) under
# least-privilege sudoers; falls back to direct sudo -n on target commands
# (never probes `sudo -n true`, which fails under command-whitelisted sudoers).
# ---------------------------------------------------------------------------
has_nginx_sync_wrapper() {
  [ -n "${NGINX_SYNC_WRAPPER}" ] && [ -f "${NGINX_SYNC_WRAPPER}" ] && [ -x "${NGINX_SYNC_WRAPPER}" ]
}

run_nginx_sync_wrapper() {
  if [ "$(id -u)" -eq 0 ]; then
    "${NGINX_SYNC_WRAPPER}" "$@"
  elif command -v sudo >/dev/null 2>&1; then
    sudo -n "${NGINX_SYNC_WRAPPER}" "$@"
  else
    return 1
  fi
}

run_nginx_priv() {
  if [ "$(id -u)" -eq 0 ]; then
    "$@"
  elif command -v sudo >/dev/null 2>&1; then
    sudo -n "$@"
  else
    "$@"
  fi
}

reload_nginx() {
  if has_nginx_sync_wrapper && run_nginx_sync_wrapper --reload >/dev/null 2>&1; then
    return 0
  fi
  if command -v systemctl >/dev/null 2>&1 && run_nginx_priv systemctl reload nginx >/dev/null 2>&1; then
    return 0
  fi
  if command -v nginx >/dev/null 2>&1 && run_nginx_priv nginx -s reload >/dev/null 2>&1; then
    return 0
  fi
  return 1
}

detect_nginx_conf() {
  if [ -n "${NGINX_CONF_PATH}" ]; then
    if [ -f "${NGINX_CONF_PATH}" ]; then
      printf '%s' "${NGINX_CONF_PATH}"
    fi
    return 0
  fi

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
}

maybe_upgrade_legacy_nginx_conf() {
  local conf_file
  conf_file="$(detect_nginx_conf)"
  if [ -z "${conf_file}" ]; then
    return 0
  fi

  # Check if host Nginx already uses root ${SITE_ROOT}/current;
  local escaped_root
  escaped_root="$(printf '%s' "${SITE_ROOT}" | sed -e 's/[.[\*^$()+?{|}\\]/\\&/g')"
  if grep -Eq "^[[:space:]]*root[[:space:]]+${escaped_root}/current[[:space:]]*;" "${conf_file}"; then
    return 0
  fi

  # Only auto-upgrade when host conf explicitly points at legacy flat ${SITE_ROOT};
  if ! grep -Eq "^[[:space:]]*root[[:space:]]+${escaped_root}[[:space:]]*;" "${conf_file}"; then
    return 0
  fi

  if [ -z "${NGINX_CONF_SOURCE}" ] || [ ! -f "${NGINX_CONF_SOURCE}" ]; then
    log "WARN: Detected legacy Nginx root in ${conf_file}, but no bundled creatorfeecalc.conf was found to auto-upgrade."
    return 0
  fi

  # Preferred path: controlled root-owned wrapper (works for non-root deploy user
  # even when /usr/sbin/nginx is not in PATH and sudoers only whitelists the wrapper).
  if has_nginx_sync_wrapper; then
    if [ -r "${conf_file}" ]; then
      NGINX_WRAPPER_BACKUP_FILE="${SITE_ROOT}/.deploy-staging-nginx-backup-$$.conf"
      cp "${conf_file}" "${NGINX_WRAPPER_BACKUP_FILE}"
    fi

    local install_src="${NGINX_CONF_SOURCE}"
    case "${install_src}" in
      /tmp/creatorfeecalc-release-*/*|"${SITE_ROOT}"/*)
        if [ -L "${install_src}" ]; then
          NGINX_WRAPPER_STAGE_FILE="${SITE_ROOT}/.deploy-staging-nginx-src-$$.conf"
          cp -L "${install_src}" "${NGINX_WRAPPER_STAGE_FILE}"
          install_src="${NGINX_WRAPPER_STAGE_FILE}"
        fi
        ;;
      *)
        NGINX_WRAPPER_STAGE_FILE="${SITE_ROOT}/.deploy-staging-nginx-src-$$.conf"
        cp -L "${install_src}" "${NGINX_WRAPPER_STAGE_FILE}"
        install_src="${NGINX_WRAPPER_STAGE_FILE}"
        ;;
    esac

    NGINX_TARGET_CONF="${conf_file}"
    log "Detected legacy Nginx root (${SITE_ROOT}) in ${conf_file}; upgrading via controlled wrapper ${NGINX_SYNC_WRAPPER}..."
    if ! run_nginx_sync_wrapper --install "${install_src}"; then
      rollback_and_fail "Controlled Nginx wrapper ${NGINX_SYNC_WRAPPER} --install failed for ${conf_file}"
    fi

    NGINX_UPGRADED=1
    NGINX_UPGRADED_VIA_WRAPPER=1
    log "Upgraded and reloaded Nginx config via ${NGINX_SYNC_WRAPPER} (${conf_file})."
    return 0
  fi

  if ! command -v nginx >/dev/null 2>&1; then
    log "WARN: Detected legacy Nginx root in ${conf_file}, but nginx binary is not in PATH and ${NGINX_SYNC_WRAPPER} is not installed."
    return 0
  fi

  # Fallback path without wrapper: test target command directly (never `sudo -n true`)
  if [ "$(id -u)" -ne 0 ] && [ ! -w "${conf_file}" ]; then
    if ! (command -v sudo >/dev/null 2>&1 && sudo -n nginx -t >/dev/null 2>&1); then
      log "WARN: Detected legacy Nginx root in ${conf_file}, but current user lacks write permission or passwordless sudo for nginx."
      return 0
    fi
  fi

  # Resolve symlink target (e.g. sites-enabled -> sites-available) to preserve symlink structure
  if [ -L "${conf_file}" ]; then
    conf_file="$(readlink -f "${conf_file}")"
  fi

  # Store backups in dedicated off-tree directory (NEVER inside sites-enabled/ or conf.d/)
  NGINX_TARGET_CONF="${conf_file}"
  local detected_mode
  detected_mode="$(stat -c '%a' "${conf_file}" 2>/dev/null || true)"
  if printf '%s' "${detected_mode}" | grep -Eq '^[0-7]{3,4}$'; then
    if [ "${#detected_mode}" -eq 3 ]; then
      NGINX_ORIG_MODE="0${detected_mode}"
    else
      NGINX_ORIG_MODE="${detected_mode}"
    fi
  fi

  if ! run_nginx_priv mkdir -p "${CFC_NGINX_BACKUP_DIR}"; then
    rollback_and_fail "Failed to create Nginx backup directory ${CFC_NGINX_BACKUP_DIR}"
  fi
  run_nginx_priv chmod 0700 "${CFC_NGINX_BACKUP_DIR}" >/dev/null 2>&1 || true
  NGINX_BACKUP_FILE="${CFC_NGINX_BACKUP_DIR}/creatorfeecalc.conf.bak.atomic-$(date -u +%Y%m%dT%H%M%SZ)-$$"
  log "Detected legacy Nginx root (${SITE_ROOT}) in ${conf_file}; upgrading smoothly to ${SITE_ROOT}/current..."

  if ! run_nginx_priv cp -a "${conf_file}" "${NGINX_BACKUP_FILE}"; then
    rollback_and_fail "Failed to back up existing Nginx config ${conf_file}"
  fi
  run_nginx_priv chmod 0600 "${NGINX_BACKUP_FILE}" >/dev/null 2>&1 || true

  if ! run_nginx_priv cp "${NGINX_CONF_SOURCE}" "${conf_file}"; then
    restore_fallback_nginx_backup "${conf_file}"
    rollback_and_fail "Failed to write upgraded Nginx config to ${conf_file}"
  fi
  run_nginx_priv chmod 0644 "${conf_file}" >/dev/null 2>&1 || true
  if [ "$(id -u)" -eq 0 ]; then
    chown root:root "${conf_file}" >/dev/null 2>&1 || true
  fi

  if ! run_nginx_priv nginx -t >/dev/null 2>&1; then
    restore_fallback_nginx_backup "${conf_file}"
    rollback_and_fail "nginx -t failed after writing upgraded config ${conf_file}; restored ${NGINX_BACKUP_FILE}"
  fi

  if ! reload_nginx; then
    restore_fallback_nginx_backup "${conf_file}"
    reload_nginx || true
    rollback_and_fail "nginx reload failed after upgrading ${conf_file}; restored ${NGINX_BACKUP_FILE}"
  fi

  NGINX_UPGRADED=1
  log "Upgraded and reloaded Nginx config (${conf_file}; backup at ${NGINX_BACKUP_FILE})."
}

restore_fallback_nginx_backup() {
  local dst="$1"
  if [ -n "${NGINX_BACKUP_FILE}" ] && [ -f "${NGINX_BACKUP_FILE}" ]; then
    run_nginx_priv cp -a "${NGINX_BACKUP_FILE}" "${dst}" || true
    run_nginx_priv chmod "${NGINX_ORIG_MODE:-0644}" "${dst}" || true
    if [ "$(id -u)" -eq 0 ]; then
      chown root:root "${dst}" >/dev/null 2>&1 || true
    fi
  fi
}

restore_nginx_if_upgraded() {
  if [ "${NGINX_UPGRADED}" -ne 1 ]; then
    return 0
  fi
  if [ "${NGINX_UPGRADED_VIA_WRAPPER}" -eq 1 ]; then
    if [ -n "${NGINX_WRAPPER_BACKUP_FILE}" ] && [ -f "${NGINX_WRAPPER_BACKUP_FILE}" ]; then
      run_nginx_sync_wrapper --install "${NGINX_WRAPPER_BACKUP_FILE}" >/dev/null 2>&1 || true
      printf '[atomic-release][ROLLBACK] Restored previous Nginx config %s via %s.\n' "${NGINX_TARGET_CONF}" "${NGINX_SYNC_WRAPPER}" >&2
    fi
  elif [ -n "${NGINX_TARGET_CONF}" ] && [ -f "${NGINX_BACKUP_FILE}" ]; then
    restore_fallback_nginx_backup "${NGINX_TARGET_CONF}"
    if run_nginx_priv nginx -t >/dev/null 2>&1; then
      reload_nginx || true
    fi
    printf '[atomic-release][ROLLBACK] Restored previous Nginx config %s from %s.\n' "${NGINX_TARGET_CONF}" "${NGINX_BACKUP_FILE}" >&2
  fi
}

# ---------------------------------------------------------------------------
# Stage 2: Extract immutable release, apply shared config, write sentinel
# ---------------------------------------------------------------------------
stage_legacy_flat_site

RELEASE_DIR="${RELEASES_DIR}/${SAFE_SHA}"
if [ -e "${RELEASE_DIR}" ]; then
  RELEASE_DIR="${RELEASES_DIR}/${SAFE_SHA}-$(date -u +%Y%m%dT%H%M%S)"
fi
RELEASE_ID="$(basename "${RELEASE_DIR}")"

STAGING_DIR="${SITE_ROOT}/.deploy-staging-${SAFE_SHA}-$$"
SMOKE_TMP_DIR=""
cleanup_all() {
  if [ -d "${STAGING_DIR}" ]; then
    rm -rf "${STAGING_DIR}"
  fi
  if [ -n "${SMOKE_TMP_DIR}" ] && [ -d "${SMOKE_TMP_DIR}" ]; then
    rm -rf "${SMOKE_TMP_DIR}"
  fi
  if [ -n "${NGINX_WRAPPER_BACKUP_FILE}" ] && [ -f "${NGINX_WRAPPER_BACKUP_FILE}" ]; then
    rm -f "${NGINX_WRAPPER_BACKUP_FILE}"
  fi
  if [ -n "${NGINX_WRAPPER_STAGE_FILE}" ] && [ -f "${NGINX_WRAPPER_STAGE_FILE}" ]; then
    rm -f "${NGINX_WRAPPER_STAGE_FILE}"
  fi
}
trap cleanup_all EXIT

mkdir -p "${STAGING_DIR}"

if [ -d "${ARTIFACT_PATH}" ]; then
  if [ -d "${ARTIFACT_PATH}/out" ] && [ -f "${ARTIFACT_PATH}/out/index.html" ]; then
    cp -a "${ARTIFACT_PATH}/out/." "${STAGING_DIR}/"
    if [ -z "${NGINX_CONF_SOURCE}" ] && [ -f "${ARTIFACT_PATH}/deploy/nginx/creatorfeecalc.conf" ]; then
      NGINX_CONF_SOURCE="${ARTIFACT_PATH}/deploy/nginx/creatorfeecalc.conf"
    fi
  else
    cp -a "${ARTIFACT_PATH}/." "${STAGING_DIR}/"
  fi
elif [ -f "${ARTIFACT_PATH}" ]; then
  tar -xzf "${ARTIFACT_PATH}" -C "${STAGING_DIR}"
  if [ -z "${NGINX_CONF_SOURCE}" ] && [ -f "${STAGING_DIR}/deploy/nginx/creatorfeecalc.conf" ]; then
    NGINX_CONF_SOURCE="${STAGING_DIR}/deploy/nginx/creatorfeecalc.conf"
  fi
  if [ -d "${STAGING_DIR}/out" ] && [ -f "${STAGING_DIR}/out/index.html" ]; then
    mv "${STAGING_DIR}/out" "${RELEASE_DIR}"
  fi
else
  die "Unsupported artifact type: ${ARTIFACT_PATH}"
fi

if [ -z "${NGINX_CONF_SOURCE}" ] && [ -f "${SCRIPT_DIR}/nginx/creatorfeecalc.conf" ]; then
  NGINX_CONF_SOURCE="${SCRIPT_DIR}/nginx/creatorfeecalc.conf"
fi

if [ ! -d "${RELEASE_DIR}" ]; then
  mv "${STAGING_DIR}" "${RELEASE_DIR}"
fi

if [ ! -f "${RELEASE_DIR}/index.html" ]; then
  die "Release artifact is missing index.html in ${RELEASE_DIR}"
fi

# Write release sentinel for Stage 3 active-root verification
mkdir -p "${RELEASE_DIR}/.well-known"
printf '%s\n' "${RELEASE_ID}" > "${RELEASE_DIR}/.well-known/atomic-release.txt"

chmod -R a+rX "${RELEASE_DIR}"

# Persist & mount tracking.json and ads.txt via shared/
for cfg in "${SHARED_PERSIST_FILES[@]}"; do
  release_cfg="${RELEASE_DIR}/${cfg}"
  shared_cfg="${SHARED_DIR}/${cfg}"

  if [ ! -e "${shared_cfg}" ]; then
    if [ -f "${release_cfg}" ]; then
      cp -a "${release_cfg}" "${shared_cfg}"
      log "Initialized ${shared_cfg} from release defaults."
    else
      die "Missing default ${cfg} in release and ${shared_cfg} does not exist."
    fi
  else
    case "${cfg}" in
      tracking.json)
        if [ -f "${release_cfg}" ]; then
          merge_shared_json "${release_cfg}" "${shared_cfg}"
          log "Forward-merged defaults into existing ${shared_cfg} (live values preserved)."
        fi
        ;;
      ads.txt)
        if [ -f "${release_cfg}" ]; then
          merge_shared_ads_txt "${release_cfg}" "${shared_cfg}"
        else
          log "Preserved existing ${shared_cfg}."
        fi
        ;;
      *)
        log "Preserved existing ${shared_cfg}."
        ;;
    esac
  fi

  rm -f "${release_cfg}"
  ln -sfn "../../shared/${cfg}" "${release_cfg}"
done

# rates.json uses the fresh release build by default; apply shared/rates.override.json ONLY if present
RATES_OVERRIDE_FILE="${SHARED_DIR}/rates.override.json"
if [ -f "${RATES_OVERRIDE_FILE}" ] && [ -f "${RELEASE_DIR}/rates.json" ]; then
  apply_rates_override "${RELEASE_DIR}/rates.json" "${RATES_OVERRIDE_FILE}"
  log "Applied explicit rate overrides from ${RATES_OVERRIDE_FILE} onto release rates.json."
fi

# ---------------------------------------------------------------------------
# Stage 3: Atomic symlink switch + optional Nginx upgrade + 7 live smoke checks + 1s rollback
# ---------------------------------------------------------------------------
PREV_TARGET=""
if [ -L "${CURRENT_LINK}" ]; then
  PREV_TARGET="$(readlink -f "${CURRENT_LINK}" 2>/dev/null || readlink "${CURRENT_LINK}")"
fi

rollback_and_fail() {
  local reason="$1"
  printf '[atomic-release][SMOKE FAIL] %s\n' "${reason}" >&2
  restore_nginx_if_upgraded
  ensure_current_is_symlink_slot
  if [ -n "${PREV_TARGET}" ] && [ -e "${PREV_TARGET}" ]; then
    ln -sfn "${PREV_TARGET}" "${CURRENT_LINK}"
    printf '[atomic-release][ROLLBACK] Reverted %s -> %s immediately.\n' "${CURRENT_LINK}" "${PREV_TARGET}" >&2
  else
    printf '[atomic-release][ROLLBACK] No previous release target available to revert.\n' >&2
  fi
  if [ "${HAD_LEGACY_FLAT_FILES}" -eq 1 ]; then
    printf '[atomic-release][ROLLBACK] Top-level legacy flat files in %s were left intact so the existing Nginx root stays online (HTTP 200).\n' "${SITE_ROOT}" >&2
  fi
  exit 1
}

ensure_current_is_symlink_slot
log "Switching ${CURRENT_LINK} -> ${RELEASE_DIR} (previous: ${PREV_TARGET:-none})"
ln -sfn "${RELEASE_DIR}" "${CURRENT_LINK}"

maybe_upgrade_legacy_nginx_conf

smoke_curl() {
  local path="$1"
  local out_file="$2"
  local url
  local -a args=(-sS --max-time 10 -o "${out_file}" -w '%{http_code}')

  if [ "${SMOKE_SCHEME}" = "https" ]; then
    url="https://${SITE_HOST}:${SMOKE_PORT}${path}"
    args+=(-k --resolve "${SITE_HOST}:${SMOKE_PORT}:${SMOKE_HOST}" -H "Host: ${SITE_HOST}")
  else
    url="http://${SMOKE_HOST}:${SMOKE_PORT}${path}"
    args+=(-H "Host: ${SITE_HOST}")
  fi

  local http_code
  http_code="$(curl "${args[@]}" "${url}" 2>/dev/null || true)"
  printf '%s' "${http_code:-000}"
}

SMOKE_TMP_DIR="$(mktemp -d)"

log "Running 7 production smoke checks against ${SMOKE_SCHEME}://${SMOKE_HOST}:${SMOKE_PORT} (Host: ${SITE_HOST})..."

# Check 1 (Sentinel): /.well-known/atomic-release.txt -> 200 and strictly equals RELEASE_ID
code="$(smoke_curl "/.well-known/atomic-release.txt" "${SMOKE_TMP_DIR}/sentinel.txt")"
sentinel_actual="$(tr -d '[:space:]' < "${SMOKE_TMP_DIR}/sentinel.txt" 2>/dev/null || true)"
if [ "${code}" != "200" ] || [ "${sentinel_actual}" != "${RELEASE_ID}" ]; then
  rollback_and_fail "Check 1 (sentinel) failed: GET /.well-known/atomic-release.txt returned HTTP ${code}, body='${sentinel_actual}' (expected '${RELEASE_ID}'). Verify Nginx root points to ${SITE_ROOT}/current and reload Nginx."
fi
log "  [1/7] PASS GET /.well-known/atomic-release.txt -> 200 (release=${RELEASE_ID})"

# Check 2: / -> 200 and contains <html lang="en"
code="$(smoke_curl "/" "${SMOKE_TMP_DIR}/home.html")"
if [ "${code}" != "200" ] || ! grep -Eq '<html[^>]*lang="en"' "${SMOKE_TMP_DIR}/home.html"; then
  rollback_and_fail "Check 2 failed: GET / returned HTTP ${code} or missing <html lang=\"en\">"
fi
log "  [2/7] PASS GET / -> 200 (<html lang=\"en\">)"

# Check 3: /zh -> 200 and contains <html lang="zh-Hans"
code="$(smoke_curl "/zh" "${SMOKE_TMP_DIR}/zh.html")"
if [ "${code}" != "200" ] || ! grep -Eq '<html[^>]*lang="zh-Hans"' "${SMOKE_TMP_DIR}/zh.html"; then
  rollback_and_fail "Check 3 failed: GET /zh returned HTTP ${code} or missing <html lang=\"zh-Hans\">"
fi
log "  [3/7] PASS GET /zh -> 200 (<html lang=\"zh-Hans\">)"

# Check 4: /zh/ -> 301 redirect (never 403)
code="$(smoke_curl "/zh/" "${SMOKE_TMP_DIR}/zh_slash.txt")"
if [ "${code}" != "301" ]; then
  rollback_and_fail "Check 4 failed: GET /zh/ returned HTTP ${code} (expected 301, never 403)"
fi
log "  [4/7] PASS GET /zh/ -> 301"

# Check 5: /tracking.json -> 200 and valid JSON via Python json.loads
code="$(smoke_curl "/tracking.json" "${SMOKE_TMP_DIR}/tracking.json")"
if [ "${code}" != "200" ]; then
  rollback_and_fail "Check 5 failed: GET /tracking.json returned HTTP ${code}"
fi
if [ -n "${PYTHON_BIN}" ]; then
  if ! "${PYTHON_BIN}" -c 'import json,sys; data=json.loads(sys.stdin.read()); assert isinstance(data, dict)' < "${SMOKE_TMP_DIR}/tracking.json"; then
    rollback_and_fail "Check 5 failed: /tracking.json is not valid JSON"
  fi
fi
log "  [5/7] PASS GET /tracking.json -> 200 (valid JSON)"

# Check 6: /sitemap.xml and /robots.txt -> 200
code_sm="$(smoke_curl "/sitemap.xml" "${SMOKE_TMP_DIR}/sitemap.xml")"
code_rb="$(smoke_curl "/robots.txt" "${SMOKE_TMP_DIR}/robots.txt")"
if [ "${code_sm}" != "200" ] || [ "${code_rb}" != "200" ]; then
  rollback_and_fail "Check 6 failed: /sitemap.xml=${code_sm}, /robots.txt=${code_rb} (expected 200)"
fi
log "  [6/7] PASS GET /sitemap.xml & /robots.txt -> 200"

# Check 7: /ads.txt -> 200
code="$(smoke_curl "/ads.txt" "${SMOKE_TMP_DIR}/ads.txt")"
if [ "${code}" != "200" ]; then
  rollback_and_fail "Check 7 failed: GET /ads.txt returned HTTP ${code}"
fi
log "  [7/7] PASS GET /ads.txt -> 200"

# ---------------------------------------------------------------------------
# Post-smoke cleanup: safe to remove legacy flat top-level files ONLY NOW
# that Nginx is verified serving from ${SITE_ROOT}/current via the sentinel.
# ---------------------------------------------------------------------------
cleanup_legacy_flat_files_after_smoke

# ---------------------------------------------------------------------------
# Cleanup old releases (retain latest KEEP_RELEASES, never delete active release)
# ---------------------------------------------------------------------------
ACTIVE_REAL="$(readlink -f "${CURRENT_LINK}" 2>/dev/null || readlink "${CURRENT_LINK}")"
release_count=0
while IFS= read -r rel_entry; do
  [ -z "${rel_entry}" ] && continue
  release_count=$((release_count + 1))
  if [ "${release_count}" -gt "${KEEP_RELEASES}" ]; then
    entry_real="$(readlink -f "${rel_entry}" 2>/dev/null || printf '%s' "${rel_entry}")"
    if [ "${entry_real}" != "${ACTIVE_REAL}" ]; then
      rm -rf "${rel_entry}"
      log "Pruned old release: ${rel_entry}"
    fi
  fi
done < <(ls -1dt "${RELEASES_DIR}"/* 2>/dev/null || true)

# ---------------------------------------------------------------------------
# Stage 4: Idempotent NeedsRadar site registry upsert (same-host integration)
# ---------------------------------------------------------------------------
if [ -n "${PYTHON_BIN}" ] && [ -f "${NEEDSRADAR_API}" ] && [ -f "${NEEDSRADAR_DB}" ]; then
  log "Detected NeedsRadar on host; upserting CreatorFeeCalc into site monitoring ledger..."
  if ! RADAR_DB_PATH="${NEEDSRADAR_DB}" "${PYTHON_BIN}" "${NEEDSRADAR_API}" \
    sites --action upsert \
    --name "CreatorFeeCalc" \
    --url "https://www.creatorfeecalc.com" \
    --db "${NEEDSRADAR_DB}" >/dev/null 2>&1; then
    RADAR_DB_PATH="${NEEDSRADAR_DB}" "${PYTHON_BIN}" "${NEEDSRADAR_API}" \
      sites --action upsert \
      --name "CreatorFeeCalc" \
      --url "https://www.creatorfeecalc.com" \
      || log "WARN: NeedsRadar upsert returned non-zero (non-fatal; release remains active)."
  fi
fi

log "Atomic release succeeded: ${CURRENT_LINK} -> ${RELEASE_DIR}"
