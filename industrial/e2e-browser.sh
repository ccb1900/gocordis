#!/usr/bin/env bash
# Real-browser product E2E: install real .gocordis-plugin packages, start the
# generic platform host, then drive the console with Chromium through Playwright.
# The client module comes from the industrial.ui package UI resource, not from
# a host-side pre-registration.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-/tmp/gocordis-industrial-browser-e2e}"
PORT="${E2E_PORT:-8188}"
URL="http://127.0.0.1:${PORT}"

if lsof -nP -iTCP:"${PORT}" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "port ${PORT} is already in use by a stale E2E host" >&2
  exit 1
fi

rm -rf "$OUT"
mkdir -p "$OUT/source"
printf 'record_id,reading\n1,42\n' > "$OUT/source/recent.csv"

if [ "${GOCORDIS_REUSE_WEB_BUILD:-0}" != "1" ]; then
  (cd "$ROOT/industrial/web" && npm run build >/dev/null)
fi
DOTNET_ROLL_FORWARD=LatestMajor DOTNET_CLI_USE_MSBUILD_SERVER=0 \
  dotnet build "$ROOT/industrial/Industrial.slnx" --nologo -m:1 --disable-build-servers >/dev/null
GOCORDIS_SKIP_DOTNET_BUILD=1 DOTNET_ROLL_FORWARD=LatestMajor \
  bash "$ROOT/industrial/pack.sh" "$OUT" >/dev/null

DOTNET_ROLL_FORWARD=LatestMajor \
GOCORDIS_INDUSTRIAL_ROOT="$OUT/runtime" \
GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY=true \
GOCORDIS_INDUSTRIAL_SEED_RESOURCE=true \
GOCORDIS_INDUSTRIAL_SOURCE_ROOT="$OUT/source" \
  dotnet "$ROOT/industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/Industrial.PackagedHost.dll" \
    "$OUT/gocordis.app.json" "$OUT/store" "$URL" >"$OUT/host.log" 2>&1 &
HOST_PID=$!
trap 'status=$?; kill -9 "$HOST_PID" 2>/dev/null || true; if [ "$status" -eq 0 ] && [ "${GOCORDIS_KEEP_TEST_ARTIFACTS:-0}" != 1 ]; then rm -rf -- "$OUT"; fi; exit "$status"' EXIT

for _ in $(seq 1 30); do
  if curl -fsS "$URL/api/query/industrial/recovery" >/dev/null 2>&1 &&
     curl -fsS "$URL/api/ui/client-modules" | grep -q 'industrial-designer'; then break; fi
  sleep 1
done
if ! curl -fsS "$URL/api/query/industrial/recovery" >/dev/null 2>&1 ||
   ! curl -fsS "$URL/api/ui/client-modules" | grep -q 'industrial-designer'; then
  cat "$OUT/host.log"
  exit 1
fi

# Incremental runs pass an explicit subset via E2E_SPECS; final acceptance uses
# the full default list. Never silently fall back to "all specs" for a small
# change: that is what made earlier verification rounds unnecessarily slow.
DEFAULT_SPECS="e2e/designer.spec.ts e2e/user-stories.spec.ts e2e/designer-gestures.spec.ts e2e/designer-usability.spec.ts e2e/designer-advanced.spec.ts e2e/designer-selection.spec.ts e2e/designer-failure.spec.ts e2e/scale-e2e.spec.ts e2e/excel-e2e.spec.ts e2e/parameters-e2e.spec.ts e2e/import-preview-e2e.spec.ts e2e/audit-fixes-e2e.spec.ts e2e/ux-audit.spec.ts e2e/file-profile-import.spec.ts e2e/target-browser.spec.ts e2e/preamble-e2e.spec.ts"
SPECS="${E2E_SPECS:-$DEFAULT_SPECS}"
if [ -n "${E2E_GREP:-}" ]; then
  (cd "$ROOT/industrial/web" && E2E_BASE_URL="$URL" E2E_ROOT="$OUT" npm run test:e2e -- $SPECS --grep "$E2E_GREP")
else
  (cd "$ROOT/industrial/web" && E2E_BASE_URL="$URL" E2E_ROOT="$OUT" npm run test:e2e -- $SPECS)
fi
echo "==> real-browser designer E2E passed: $URL"
