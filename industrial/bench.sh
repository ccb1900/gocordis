#!/usr/bin/env bash
# Fixed-scale performance baseline (convergence report §4). Produces
# artifacts/perf-baseline.json bound to the current commit. Numbers only —
# no pass/fail: performance regressions are judged against this baseline.
#
# Measured at 800 bindings (80 machines x 10 file profiles), the audit scale:
#   hostStartMs      packaged host cold start -> first OK API response
#   import800Ms      CSV import of 800 bindings
#   schedulerTickMs  median of 5 binding-scheduler ticks over 800 bindings
#   collectionMs     one real file collected end to end through a binding
# The store-open budget is pinned separately by StoreInitializationTests.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-/tmp/gocordis-industrial-bench}"
PORT="${BENCH_PORT:-8194}"
URL="http://127.0.0.1:${PORT}"

now_ms() { python3 -c 'import time; print(int(time.time()*1000))'; }

if lsof -nP -iTCP:"${PORT}" -sTCP:LISTEN >/dev/null 2>&1; then
  echo "port ${PORT} is already in use" >&2
  exit 1
fi

rm -rf "$OUT"
mkdir -p "$OUT/source"
STAMP=$(date -u -d '-1 day' +%Y%m%d 2>/dev/null || date -v-1d +%Y%m%d)
printf 'record_id,reading\n1,42\n2,43\n3,44\n' > "$OUT/source/${STAMP}.csv"

DOTNET_ROLL_FORWARD=LatestMajor bash "$ROOT/industrial/pack.sh" "$OUT" >/dev/null

GOCORDIS_INDUSTRIAL_ROOT="$OUT/runtime" \
GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY=true \
GOCORDIS_INDUSTRIAL_SEED_RESOURCE=true \
GOCORDIS_INDUSTRIAL_SOURCE_ROOT="$OUT/source" \
  DOTNET_ROLL_FORWARD=LatestMajor dotnet \
    "$ROOT/industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/Industrial.PackagedHost.dll" \
    "$OUT/gocordis.app.json" "$OUT/store" "$URL" >"$OUT/host.log" 2>&1 &
HOST_PID=$!
trap 'kill -9 "$HOST_PID" 2>/dev/null || true' EXIT

# One python for helper scripts: pyftpdlib is not needed here, but the
# CSV bodies are assembled (JSON-escaped) through the venv interpreter.
PYTHON=python
if ! command -v "$PYTHON" >/dev/null 2>&1; then PYTHON=python3; fi
VPY="$OUT/venv/bin/python"
if [ ! -x "$VPY" ] && [ -x "$OUT/venv/Scripts/python.exe" ]; then VPY="$OUT/venv/Scripts/python.exe"; fi
if [ ! -x "$VPY" ]; then "$PYTHON" -m venv "$OUT/venv"; fi

t0=$(now_ms)
READY=0
for _ in $(seq 1 240); do
  if curl -fsS "$URL/api/query/industrial/recovery" >/dev/null 2>&1; then READY=1; break; fi
  sleep 0.5
done
t1=$(now_ms)
if [ "$READY" != "1" ]; then echo "host did not become ready" >&2; tail -20 "$OUT/host.log" >&2; exit 1; fi
HOST_START_MS=$((t1 - t0))

post() { curl -fsS -X POST "$URL/api/command/industrial/$1" -H 'Content-Type: application/json' --data-raw "$2" >/dev/null; }
post_csv() { local command="$1" csv="$2"
  "$VPY" - "$csv" <<'PY' > "$OUT/body.json"
import json, sys
print(json.dumps({"csv": open(sys.argv[1], encoding="utf-8").read()}))
PY
  curl -fsS -X POST "$URL/api/command/industrial/$command" \
    -H 'Content-Type: application/json' --data-binary @"$OUT/body.json" >/dev/null
}

MACHINES_CSV="$OUT/machines.csv"
{
  echo "id,name,endpoint"
  for i in $(seq 0 79); do echo "bench-m-$i,Bench $i,10.0.0.$((i+1))"; done
} > "$MACHINES_CSV"
post_csv import-machines "$MACHINES_CSV"

PROFILES_CSV="$OUT/profiles.csv"
{
  echo "id,name,fileNamePattern,format,delimiter,hasHeader,encoding,mapping,required"
  for p in $(seq 1 10); do echo "bench-p-$p,P$p,bench-$p-*.csv,csv,,true,utf-8,value=reading,value"; done
} > "$PROFILES_CSV"
post_csv import-file-profiles "$PROFILES_CSV"

BINDINGS_CSV="$OUT/bindings.csv"
{
  echo "id,name,machineId,workflowId,workflowVersion,fileProfileId,sourceResourceId,targetResourceIds,triggerKind,cron,parameters"
  for m in $(seq 0 79); do for p in $(seq 1 10); do
    echo "bench-b-$m-$p,B $m/$p,bench-m-$m,bench-template,1,bench-p-$p,source-1,bench-target,manual,,lookbackDays=1;timezone=Asia/Shanghai"
  done; done
} > "$BINDINGS_CSV"

post save-resource '{"id":"bench-target","name":"Bench target","type":"sqlite","provider":"local","config":{"database":"'"$OUT"'/bench-target.db"},"enabled":true}'
post save-workflow '{"workflowId":"bench-template","name":"Bench template","version":1,"nodes":[{"id":"src","type":"industrial.filesystem.local","config":{"resourceId":"source-1"},"x":0,"y":0},{"id":"read","type":"industrial.reader.csv","config":{},"x":100,"y":0},{"id":"store","type":"industrial.sink.sqlite","config":{"targetResourceId":"bench-target"},"x":200,"y":0}],"edges":[{"source":"src","sourcePort":"files","target":"read","targetPort":"input"},{"source":"read","sourcePort":"records","target":"store","targetPort":"records"}],"trigger":{"kind":"manual","cron":null,"eventName":null,"config":{}},"resourceReferences":["source-1","bench-target"],"layout":{}}'
post publish-workflow '{"workflowId":"bench-template"}'

t2=$(now_ms)
post_csv import-bindings "$BINDINGS_CSV"
t3=$(now_ms)
IMPORT800_MS=$((t3 - t2))

BIND_COUNT=$(curl -fsS "$URL/api/query/industrial/bindings?limit=1" \
  | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("total") or len(d.get("data") or []))')

TICKS=""
for _ in 1 2 3 4 5; do
  ts=$(now_ms)
  post binding-scheduler-tick '{}'
  te=$(now_ms)
  TICKS="$TICKS $((te - ts))"
done
TICK_MEDIAN=$(printf '%s\n' $TICKS | tr ' ' '\n' | sort -n | sed -n 3p)

# One real collection through the first binding. The timer must include the
# terminal business-date outcome, not just the command acknowledgement.
t4=$(now_ms)
post run-binding '{"bindingId":"bench-b-0-1","lookbackDays":2,"parameters":"timezone=Asia/Shanghai"}'
for _ in $(seq 1 120); do
  terminal=$(curl -fsS "$URL/api/query/industrial/business-dates-query?bindingId=bench-b-0-1&status=Succeeded" \
    | python3 -c 'import json,sys; d=json.load(sys.stdin); print(d.get("total") or len(d.get("data") or []))' 2>/dev/null || echo 0)
  if [ "$terminal" -gt 0 ]; then break; fi
  sleep 1
done
t5=$(now_ms)
COLLECTION_MS=$((t5 - t4))
if [ "$terminal" -le 0 ]; then
  echo 'bench collection did not reach a succeeded business date' >&2
  exit 1
fi

head_sha=$(git -C "$ROOT" rev-parse HEAD)
BIND_COUNT="$BIND_COUNT" HOST_START_MS="$HOST_START_MS" IMPORT800_MS="$IMPORT800_MS" \
TICK_MEDIAN="$TICK_MEDIAN" COLLECTION_MS="$COLLECTION_MS" HEAD_SHA="$head_sha" \
python3 - <<'PY'
import datetime, json, os, sys
host_start, import_ms, bindings, tick_median, collection_ms, head = (
    os.environ["HOST_START_MS"], os.environ["IMPORT800_MS"], os.environ["BIND_COUNT"],
    os.environ["TICK_MEDIAN"], os.environ["COLLECTION_MS"], os.environ["HEAD_SHA"])
evidence = {
    "status": "recorded",
    "headSha": head,
    "conclusion": "recorded",
    "scale": {"bindings": int(bindings), "note": "80 machines x 10 file profiles"},
    "hostStartMs": int(host_start),
    "import800Ms": int(import_ms),
    "schedulerTickMs": {"medianOf5": int(tick_median)},
    "collectionMs": int(collection_ms),
    "collectionTimingBoundary": "command start -> succeeded business date observed via API",
    "storeOpen": {"note": "schema-once budget pinned by StoreInitializationTests"},
    "note": "Fixed-scale baseline per the convergence report section 4. "
            "No pass/fail: regressions are judged against this file.",
    "measuredAt": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
}
os.makedirs("artifacts", exist_ok=True)
with open("artifacts/perf-baseline.json", "w", encoding="utf-8") as handle:
    json.dump(evidence, handle, ensure_ascii=False, indent=2)
print("perf baseline recorded:", evidence["scale"], "| tick median", tick_median, "ms | collection", collection_ms, "ms | host start", host_start, "ms")
PY
echo "==> benchmark complete: artifacts/perf-baseline.json"
