#!/usr/bin/env bash
# CreatorFeeCalc standardized 4-stage atomic release script for Tencent Cloud VPS.
# Usage:
#   deploy/atomic-release.sh <artifact_tar_gz_or_dir> [release_sha]
#
# Environment overrides (production defaults):
#   SITE_ROOT      /var/www/creatorfeecalc
#   SITE_HOST      www.creatorfeecalc.com
#   SMOKE_SCHEME   https          (use http when probing an HTTP-only origin or local test server)
#   SMOKE_HOST     127.0.0.1
#   SMOKE_PORT     443
#   KEEP_RELEASES  5
#   NEEDSRADAR_API /opt/needsradar/current/engine/personal_api.py
#   NEEDSRADAR_DB  /root/projects/demand-radar-research/radar_database.db
set -euo pipefail

ARTIFACT_PATH="${1:-${RELEASE_ARTIFACT:-}}"
RELEASE_SHA="${2:-${RELEASE_SHA:-$(date -u +%Y%m%dT%H%M%SZ)}}"

SITE_ROOT="${SITE_ROOT:-/var/www/creatorfeecalc}"
RELEASES_DIR="${SITE_ROOT}/releases"
SHARED_DIR="${SITE_ROOT}/shared"
CURRENT_LINK="${SITE_ROOT}/current"

SITE_HOST="${SITE_HOST:-www.creatorfeecalc.com}"
SMOKE_SCHEME="${SMOKE_SCHEME:-https}"
SMOKE_HOST="${SMOKE_HOST:-127.0.0.1}"
SMOKE_PORT="${SMOKE_PORT:-443}"
KEEP_RELEASES="${KEEP_RELEASES:-5}"

NEEDSRADAR_API="${NEEDSRADAR_API:-/opt/needsradar/current/engine/personal_api.py}"
NEEDSRADAR_DB="${NEEDSRADAR_DB:-/root/projects/demand-radar-research/radar_database.db}"

SHARED_FILES=("tracking.json" "rates.json" "ads.txt")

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
if command -v python3 >/dev/null 2>&1; then
  PYTHON_BIN="python3"
elif command -v python >/dev/null 2>&1; then
  PYTHON_BIN="python"
fi

# ---------------------------------------------------------------------------
# Stage 1: Lossless legacy flat-directory auto-migration (zero data loss)
# ---------------------------------------------------------------------------
migrate_legacy_flat_site() {
  mkdir -p "${SITE_ROOT}" "${RELEASES_DIR}" "${SHARED_DIR}"

  # Detect any legacy flat files directly under SITE_ROOT (excluding atomic dirs & ACME)
  local legacy_items=()
  local entry base
  shopt -s nullglob dotglob
  for entry in "${SITE_ROOT}"/*; do
    base="$(basename "${entry}")"
    case "${base}" in
      releases|shared|current|.well-known|.deploy-staging-*)
        continue
        ;;
      *)
        legacy_items+=("${entry}")
        ;;
    esac
  done
  shopt -u nullglob dotglob

  if [ "${#legacy_items[@]}" -eq 0 ]; then
    return 0
  fi

  log "Detected legacy flat directory under ${SITE_ROOT} (${#legacy_items[@]} top-level items). Starting lossless migration..."

  # 1a. Rescue live persistent config files BEFORE moving anything
  local cfg
  for cfg in "${SHARED_FILES[@]}"; do
    if [ -f "${SITE_ROOT}/${cfg}" ] && [ ! -L "${SITE_ROOT}/${cfg}" ] && [ ! -e "${SHARED_DIR}/${cfg}" ]; then
      cp -a "${SITE_ROOT}/${cfg}" "${SHARED_DIR}/${cfg}"
      log "Rescued legacy ${cfg} -> ${SHARED_DIR}/${cfg}"
    fi
  done

  # 1b. Archive legacy static files into releases/legacy-pre-atomic-<timestamp> (never rm -rf)
  local ts legacy_dir
  ts="$(date -u +%Y%m%dT%H%M%SZ)"
  legacy_dir="${RELEASES_DIR}/legacy-pre-atomic-${ts}"
  mkdir -p "${legacy_dir}"
  for entry in "${legacy_items[@]}"; do
    mv "${entry}" "${legacy_dir}/"
  done
  log "Archived legacy flat files to ${legacy_dir}"

  # 1c. Mount shared symlinks inside the archived legacy release & establish initial current link
  for cfg in "${SHARED_FILES[@]}"; do
    if [ -f "${SHARED_DIR}/${cfg}" ]; then
      ln -sfn "../../shared/${cfg}" "${legacy_dir}/${cfg}"
    fi
  done

  if [ ! -L "${CURRENT_LINK}" ]; then
    ln -sfn "${legacy_dir}" "${CURRENT_LINK}"
    log "Initialized ${CURRENT_LINK} -> ${legacy_dir} (rollback anchor)"
  fi
}

# ---------------------------------------------------------------------------
# Forward-compatible JSON merge: fill newly added defaults while preserving
# 100% of existing live keys/values (affiliateUrls, ads, useExternalCmp, etc.)
# ---------------------------------------------------------------------------
merge_shared_json() {
  local default_file="$1"
  local shared_file="$2"

  if [ -n "${PYTHON_BIN}" ]; then
    "${PYTHON_BIN}" - "${default_file}" "${shared_file}" <<'PYEOF'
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

parent_dir = os.path.dirname(os.path.abspath(shared_path))
fd, tmp_path = tempfile.mkstemp(prefix=".merge-", suffix=".json", dir=parent_dir)
try:
    with os.fdopen(fd, "w", encoding="utf-8") as out:
        json.dump(result, out, indent=2, ensure_ascii=False)
        out.write("\n")
    # Preserve permissions if possible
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
    ' "${default_file}" "${shared_file}" > "${tmp_out}"
    mv -f "${tmp_out}" "${shared_file}"
  else
    log "WARN: Neither python3 nor jq found; keeping ${shared_file} unmodified."
  fi
}

# ---------------------------------------------------------------------------
# Stage 2: Extract immutable release & mount persistent shared symlinks
# ---------------------------------------------------------------------------
migrate_legacy_flat_site

RELEASE_DIR="${RELEASES_DIR}/${SAFE_SHA}"
if [ -e "${RELEASE_DIR}" ]; then
  RELEASE_DIR="${RELEASES_DIR}/${SAFE_SHA}-$(date -u +%Y%m%dT%H%M%S)"
fi

STAGING_DIR="${SITE_ROOT}/.deploy-staging-${SAFE_SHA}-$$"
cleanup_staging() {
  if [ -d "${STAGING_DIR}" ]; then
    rm -rf "${STAGING_DIR}"
  fi
}
trap cleanup_staging EXIT

mkdir -p "${STAGING_DIR}"

if [ -d "${ARTIFACT_PATH}" ]; then
  if [ -d "${ARTIFACT_PATH}/out" ] && [ -f "${ARTIFACT_PATH}/out/index.html" ]; then
    cp -a "${ARTIFACT_PATH}/out/." "${STAGING_DIR}/"
  else
    cp -a "${ARTIFACT_PATH}/." "${STAGING_DIR}/"
  fi
elif [ -f "${ARTIFACT_PATH}" ]; then
  tar -xzf "${ARTIFACT_PATH}" -C "${STAGING_DIR}"
  if [ -d "${STAGING_DIR}/out" ] && [ -f "${STAGING_DIR}/out/index.html" ]; then
    mv "${STAGING_DIR}/out" "${RELEASE_DIR}"
  fi
else
  die "Unsupported artifact type: ${ARTIFACT_PATH}"
fi

if [ ! -d "${RELEASE_DIR}" ]; then
  mv "${STAGING_DIR}" "${RELEASE_DIR}"
fi

if [ ! -f "${RELEASE_DIR}/index.html" ]; then
  die "Release artifact is missing index.html in ${RELEASE_DIR}"
fi

chmod -R a+rX "${RELEASE_DIR}"

for cfg in "${SHARED_FILES[@]}"; do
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
      tracking.json|rates.json)
        if [ -f "${release_cfg}" ]; then
          merge_shared_json "${release_cfg}" "${shared_cfg}"
          log "Forward-merged defaults into existing ${shared_cfg} (live values preserved)."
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

# ---------------------------------------------------------------------------
# Stage 3: Atomic symlink switch + 6 live smoke checks + 1-second rollback
# ---------------------------------------------------------------------------
PREV_TARGET=""
if [ -L "${CURRENT_LINK}" ]; then
  PREV_TARGET="$(readlink -f "${CURRENT_LINK}" 2>/dev/null || readlink "${CURRENT_LINK}")"
fi

log "Switching ${CURRENT_LINK} -> ${RELEASE_DIR} (previous: ${PREV_TARGET:-none})"
ln -sfn "${RELEASE_DIR}" "${CURRENT_LINK}"

rollback_and_fail() {
  local reason="$1"
  printf '[atomic-release][SMOKE FAIL] %s\n' "${reason}" >&2
  if [ -n "${PREV_TARGET}" ] && [ -e "${PREV_TARGET}" ]; then
    ln -sfn "${PREV_TARGET}" "${CURRENT_LINK}"
    printf '[atomic-release][ROLLBACK] Reverted %s -> %s immediately.\n' "${CURRENT_LINK}" "${PREV_TARGET}" >&2
  else
    printf '[atomic-release][ROLLBACK] No previous release target available to revert.\n' >&2
  fi
  exit 1
}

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

  curl "${args[@]}" "${url}" || printf '000'
}

SMOKE_TMP_DIR="$(mktemp -d)"
cleanup_all() {
  cleanup_staging
  if [ -d "${SMOKE_TMP_DIR}" ]; then
    rm -rf "${SMOKE_TMP_DIR}"
  fi
}
trap cleanup_all EXIT

log "Running 6 production smoke checks against ${SMOKE_SCHEME}://${SMOKE_HOST}:${SMOKE_PORT} (Host: ${SITE_HOST})..."

# Check 1: / -> 200 and contains <html lang="en"
code="$(smoke_curl "/" "${SMOKE_TMP_DIR}/home.html")"
if [ "${code}" != "200" ] || ! grep -Eq '<html[^>]*lang="en"' "${SMOKE_TMP_DIR}/home.html"; then
  rollback_and_fail "Check 1 failed: GET / returned HTTP ${code} or missing <html lang=\"en\">"
fi
log "  [1/6] PASS GET / -> 200 (<html lang=\"en\">)"

# Check 2: /zh -> 200 and contains <html lang="zh-Hans"
code="$(smoke_curl "/zh" "${SMOKE_TMP_DIR}/zh.html")"
if [ "${code}" != "200" ] || ! grep -Eq '<html[^>]*lang="zh-Hans"' "${SMOKE_TMP_DIR}/zh.html"; then
  rollback_and_fail "Check 2 failed: GET /zh returned HTTP ${code} or missing <html lang=\"zh-Hans\">"
fi
log "  [2/6] PASS GET /zh -> 200 (<html lang=\"zh-Hans\">)"

# Check 3: /zh/ -> 301 redirect (never 403)
code="$(smoke_curl "/zh/" "${SMOKE_TMP_DIR}/zh_slash.txt")"
if [ "${code}" != "301" ]; then
  rollback_and_fail "Check 3 failed: GET /zh/ returned HTTP ${code} (expected 301, never 403)"
fi
log "  [3/6] PASS GET /zh/ -> 301"

# Check 4: /tracking.json -> 200 and valid JSON via Python json.loads
code="$(smoke_curl "/tracking.json" "${SMOKE_TMP_DIR}/tracking.json")"
if [ "${code}" != "200" ]; then
  rollback_and_fail "Check 4 failed: GET /tracking.json returned HTTP ${code}"
fi
if [ -n "${PYTHON_BIN}" ]; then
  if ! "${PYTHON_BIN}" -c 'import json,sys; data=json.loads(open(sys.argv[1], encoding="utf-8").read()); assert isinstance(data, dict)' "${SMOKE_TMP_DIR}/tracking.json"; then
    rollback_and_fail "Check 4 failed: /tracking.json is not valid JSON"
  fi
fi
log "  [4/6] PASS GET /tracking.json -> 200 (valid JSON)"

# Check 5: /sitemap.xml and /robots.txt -> 200
code_sm="$(smoke_curl "/sitemap.xml" "${SMOKE_TMP_DIR}/sitemap.xml")"
code_rb="$(smoke_curl "/robots.txt" "${SMOKE_TMP_DIR}/robots.txt")"
if [ "${code_sm}" != "200" ] || [ "${code_rb}" != "200" ]; then
  rollback_and_fail "Check 5 failed: /sitemap.xml=${code_sm}, /robots.txt=${code_rb} (expected 200)"
fi
log "  [5/6] PASS GET /sitemap.xml & /robots.txt -> 200"

# Check 6: /ads.txt -> 200
code="$(smoke_curl "/ads.txt" "${SMOKE_TMP_DIR}/ads.txt")"
if [ "${code}" != "200" ]; then
  rollback_and_fail "Check 6 failed: GET /ads.txt returned HTTP ${code}"
fi
log "  [6/6] PASS GET /ads.txt -> 200"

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
