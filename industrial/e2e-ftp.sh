#!/usr/bin/env bash
# Real FTP E2E (PR-04): a real FTP server (pyftpdlib) serving a realistic
# on-site CSV corpus — header, headerless (ColumnN columnMap) and preamble
# key-value shapes across three machines — collected through the packaged
# product chain: vault credential → ftp resources → real connection test →
# file profiles → published workflows → bindings → FTP download into the
# local cache → the SAME ledger/stage/delivery pipeline → SQLite targets.
# No mock FTP client or server, and no second execution path.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-/tmp/gocordis-industrial-ftp-e2e}"
PORT="${FTP_E2E_PORT:-8193}"
URL="http://127.0.0.1:${PORT}"
FTP_PORT="${FTP_E2E_FTP_PORT:-2121}"
FTP_USER="${FTP_E2E_FTP_USER:-collector}"
FTP_PASS="${FTP_E2E_FTP_PASS:-Collect!Ftp42}"
PASSIVE_FROM="${FTP_E2E_PASSIVE_FROM:-61000}"
PASSIVE_TO="${FTP_E2E_PASSIVE_TO:-61100}"

# Git Bash on Windows ships a Microsoft Store `python3` stub that exits
# silently, and native Windows processes need real Windows paths in env
# vars. Convert once; both conversions degrade to no-ops off Windows.
# The output directory is reset BEFORE anything inside it is created.
rm -rf "$OUT"
mkdir -p "$OUT/source" "$OUT/ftp-root/M01" "$OUT/ftp-root/M02" "$OUT/ftp-root/M03"

if command -v cygpath >/dev/null 2>&1; then OUT_WIN=$(cygpath -w "$OUT"); else OUT_WIN="$OUT"; fi

# One interpreter for every call site: macOS ships python3 without a
# `python` alias, Windows Git Bash often only has `python`. When the
# python3 on PATH is a silent stub (Microsoft Store), shim it to the
# resolved interpreter.
PYTHON=python
if ! command -v "$PYTHON" >/dev/null 2>&1; then PYTHON=python3; fi
if ! "$PYTHON" -c "import sys" >/dev/null 2>&1; then
  SHIM="$OUT/shim"
  mkdir -p "$SHIM"
  printf '#!/usr/bin/env bash\nexec "%s" "$@"\n' "$(command -v "$PYTHON")" > "$SHIM/python3"
  chmod +x "$SHIM/python3"
  PATH="$SHIM:$PATH"
  export PATH
fi
# pyftpdlib installs into a venv under OUT: PEP 668 forbids pip into the
# system interpreter on macOS/many Linux distros, and OUT is rebuilt fresh
# on every run. The venv interpreter serves every call site below.
VPY="$OUT/venv/bin/python"
if [ ! -x "$VPY" ] && [ -x "$OUT/venv/Scripts/python.exe" ]; then VPY="$OUT/venv/Scripts/python.exe"; fi
if [ ! -x "$VPY" ]; then
  "$PYTHON" -m venv "$OUT/venv"
fi
if ! "$VPY" -c "import pyftpdlib" >/dev/null 2>&1; then
  "$VPY" -m pip install --quiet pyftpdlib
fi

# The binding run collects the business day encoded in the file name, so the
# corpus stamp is computed in the binding's business timezone, not UTC.
STAMP=$("$VPY" - <<'PY'
from datetime import datetime, timedelta, timezone
# China has no DST, so a fixed +08:00 offset is the exact Asia/Shanghai day
# arithmetic without depending on the optional tzdata package on Windows.
beijing = timezone(timedelta(hours=8))
yesterday = datetime.now(beijing).date() - timedelta(days=1)
print(yesterday.strftime("%Y%m%d"))
PY
)

"$VPY" - "$FTP_PORT" <<'PY'
import socket, sys
try:
    with socket.create_connection(("127.0.0.1", int(sys.argv[1])), timeout=1):
        raise SystemExit(f"FTP port {sys.argv[1]} is already served; "
                         "set FTP_E2E_FTP_PORT to a free port")
except (ConnectionRefusedError, TimeoutError, OSError):
    pass
PY

# --- on-site CSV corpus: three machines, three real file shapes ------------
cat > "$OUT/ftp-root/M01/${STAMP}.csv" <<'CSV'
record_id,reading,unit
1,42,mm/s
2,43,mm/s
3,44,mm/s
CSV
cat > "$OUT/ftp-root/M02/${STAMP}.csv" <<'CSV'
101,23.5,OK
102,24.1,OK
103,25.9,WARN
CSV
cat > "$OUT/ftp-root/M03/${STAMP}.csv" <<'CSV'
work_order: WO-FTP-0042
device: M03-CNC

record_id,reading
1,120
2,131
CSV

# --- real FTP server --------------------------------------------------------
"$VPY" - "$OUT/ftp-root" "$FTP_PORT" "$FTP_USER" "$FTP_PASS" \
    "$PASSIVE_FROM" "$PASSIVE_TO" >"$OUT/ftp-server.log" 2>&1 <<'PY' &
import sys
from pyftpdlib.authorizers import DummyAuthorizer
from pyftpdlib.handlers import FTPHandler
from pyftpdlib.servers import FTPServer

root, port, user, password = sys.argv[1], int(sys.argv[2]), sys.argv[3], sys.argv[4]
passive = range(int(sys.argv[5]), int(sys.argv[6]))
authorizer = DummyAuthorizer()
authorizer.add_user(user, password, root, perm="elr")
handler = FTPHandler
handler.authorizer = authorizer
handler.passive_ports = passive
handler.banner = "gocordis industrial ftp e2e"
FTPServer(("127.0.0.1", port), handler).serve_forever()
PY
FTP_PID=$!
HOST_PID=""
trap 'status=$?; [ -n "$FTP_PID" ] && kill -9 "$FTP_PID" 2>/dev/null || true; [ -n "$HOST_PID" ] && kill -9 "$HOST_PID" 2>/dev/null || true; if [ "$status" -eq 0 ] && [ "${GOCORDIS_KEEP_TEST_ARTIFACTS:-0}" != 1 ]; then rm -rf -- "$OUT"; fi; exit "$status"' EXIT

"$VPY" - "$FTP_PORT" <<'PY'
import socket, sys, time
for _ in range(50):
    try:
        with socket.create_connection(("127.0.0.1", int(sys.argv[1])), timeout=1):
            sys.exit(0)
    except OSError:
        time.sleep(0.2)
raise SystemExit("FTP server did not come up")
PY

# --- packaged product host --------------------------------------------------
if [ "${GOCORDIS_REUSE_WEB_BUILD:-0}" != "1" ]; then
  (cd "$ROOT/industrial/web" && npm run build >/dev/null)
fi
if ! DOTNET_ROLL_FORWARD=LatestMajor bash "$ROOT/industrial/pack.sh" "$OUT" >"$OUT/pack.log" 2>&1; then
  tail -30 "$OUT/pack.log" >&2
  exit 1
fi

DOTNET_ROLL_FORWARD=LatestMajor \
GOCORDIS_INDUSTRIAL_ROOT="$OUT_WIN/runtime" \
GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY=true \
  dotnet "$ROOT/industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/Industrial.PackagedHost.dll" \
    "$OUT/gocordis.app.json" "$OUT/store" "$URL" >"$OUT/host.log" 2>&1 &
HOST_PID=$!

for _ in $(seq 1 30); do
  if curl -fsS "$URL/api/query/industrial/recovery" >/dev/null 2>&1; then break; fi
  sleep 1
done
if ! curl -fsS "$URL/api/query/industrial/recovery" >/dev/null 2>&1; then
  cat "$OUT/host.log"
  exit 1
fi

post() { curl -fsS -X POST "$URL/api/command/industrial/$1" \
  -H 'content-type: application/json' --data "$2" >/dev/null; }

# --- credentials and FTP resources through the product API ------------------
post save-credential "$("$VPY" - "$FTP_USER" "$FTP_PASS" <<'PY'
import json, sys
print(json.dumps({
    "id": "ftp-collect", "name": "FTP collector",
    "kind": "username-password",
    "secret": json.dumps({"username": sys.argv[1], "password": sys.argv[2]}),
}))
PY
)"

for m in m01 m02 m03; do
  machine=$(echo "$m" | tr '[:lower:]' '[:upper:]')
  post save-resource "$("$VPY" - "$m" "$machine" "$FTP_PORT" "$OUT" <<'PY'
import json, os, sys
machine, machine_upper, ftp_port, out = sys.argv[1:5]
# os.path.join keeps Windows backslashes on Windows and forward slashes
# elsewhere — a literal "\ftp-cache" directory name breaks POSIX caches.
print(json.dumps({
    "id": f"ftp-{machine}", "name": f"FTP {machine_upper}",
    "type": "ftp", "provider": "local",
    "config": {
        "host": "127.0.0.1", "port": ftp_port, "encryption": "none",
        "root": f"/{machine_upper}",
        "cacheRoot": os.path.join(out, "ftp-cache", "ftp-" + machine),
    },
    "credentialId": "ftp-collect", "enabled": True,
}))
PY
)"
  post save-resource "{\"id\": \"target-$m\", \"name\": \"Target $m\",
    \"type\": \"sqlite\", \"provider\": \"local\", \"config\": {}, \"enabled\": true}"
  post save-machine "{\"id\": \"$m\", \"name\": \"Machine $m\", \"endpoint\": \"\", \"enabled\": true}"
done

# The connection test must pass over the real socket before anything runs.
# test-resource throws (HTTP 500) when the real FTP connection fails, so a
# 202 here already IS the passing assertion.
for m in m01 m02 m03; do
  curl -fsS -X POST "$URL/api/command/industrial/test-resource" \
    -H 'content-type: application/json' --data "{\"id\": \"ftp-$m\"}" >/dev/null
done
curl -fsS "$URL/api/query/industrial/resource-tests" | "$VPY" -c 'import json, sys
tests = json.load(sys.stdin)["data"]
assert len(tests) == 3, tests
assert all(entry["ok"] is True for entry in tests), tests'

# --- file profiles: the three on-site shapes --------------------------------
post save-file-profile '{
  "id": "fp-ftp-header", "name": "FTP header CSV", "fileNamePattern": "*.csv",
  "format": "csv", "delimiter": ",", "hasHeader": true, "encoding": "utf-8",
  "enabled": true, "table": "records_m01",
  "columns": [
    {"target": "record_id", "source": "record_id", "type": "int", "required": true},
    {"target": "reading", "source": "reading", "type": "int", "required": true},
    {"target": "unit", "source": "unit", "type": "text"}
  ],
  "required": ["record_id", "reading"]
}'
post save-file-profile '{
  "id": "fp-ftp-headerless", "name": "FTP headerless CSV", "fileNamePattern": "*.csv",
  "format": "csv", "delimiter": ",", "hasHeader": false, "encoding": "utf-8",
  "enabled": true, "table": "records_m02",
  "columns": [
    {"target": "sequence", "source": "sequence", "type": "int", "required": true},
    {"target": "temperature", "source": "temperature", "type": "float", "required": true},
    {"target": "status", "source": "status", "type": "text"}
  ],
  "required": ["sequence", "temperature"],
  "reader": {"columnMap": {"sequence": "Column1", "temperature": "Column2", "status": "Column3"}}
}'
post save-file-profile '{
  "id": "fp-ftp-preamble", "name": "FTP preamble CSV", "fileNamePattern": "*.csv",
  "format": "csv", "delimiter": ",", "hasHeader": true, "encoding": "utf-8",
  "enabled": true, "table": "records_m03",
  "columns": [
    {"target": "work_order", "source": "work_order", "type": "text", "required": true},
    {"target": "record_id", "source": "record_id", "type": "int", "required": true},
    {"target": "reading", "source": "reading", "type": "int", "required": true}
  ],
  "required": ["work_order", "record_id"],
  "reader": {"preamble": {"enabled": true, "required": ["work_order"]}}
}'

# --- published workflows over the FTP source node ---------------------------
workflow() {  # id, source-resource, target-resource
  post save-workflow "{
    \"workflowId\": \"$1\", \"name\": \"$1\", \"version\": 1,
    \"nodes\": [
      {\"id\": \"src\", \"type\": \"industrial.filesystem.ftp\",
       \"config\": {\"resourceId\": \"$2\"}, \"x\": 0, \"y\": 0},
      {\"id\": \"read\", \"type\": \"industrial.reader.csv\", \"config\": {}, \"x\": 100, \"y\": 0},
      {\"id\": \"store\", \"type\": \"industrial.sink.sqlite\",
       \"config\": {\"targetResourceId\": \"$3\"}, \"x\": 200, \"y\": 0}
    ],
    \"edges\": [
      {\"source\": \"src\", \"sourcePort\": \"files\", \"target\": \"read\", \"targetPort\": \"input\"},
      {\"source\": \"read\", \"sourcePort\": \"records\", \"target\": \"store\", \"targetPort\": \"records\"}
    ],
    \"trigger\": {\"kind\": \"manual\", \"cron\": null, \"eventName\": null, \"config\": {}},
    \"resourceReferences\": [\"$2\", \"$3\"], \"layout\": {}
  }"
  post publish-workflow "{\"workflowId\": \"$1\"}"
}
workflow ftp-flow-m01 ftp-m01 target-m01
workflow ftp-flow-m02 ftp-m02 target-m02
workflow ftp-flow-m03 ftp-m03 target-m03

# --- bindings: the real deployment relationship -----------------------------
post import-bindings "$("$VPY" <<'PY'
import json
header = ("id,name,machineId,workflowId,workflowVersion,fileProfileId,"
          "sourceResourceId,targetResourceIds,triggerKind,cron,parameters,timezone")
rows = [
    "ftp-binding-m01,M01 FTP,m01,ftp-flow-m01,1,fp-ftp-header,ftp-m01,target-m01,manual,,,Asia/Shanghai",
    "ftp-binding-m02,M02 FTP,m02,ftp-flow-m02,1,fp-ftp-headerless,ftp-m02,target-m02,manual,,,Asia/Shanghai",
    "ftp-binding-m03,M03 FTP,m03,ftp-flow-m03,1,fp-ftp-preamble,ftp-m03,target-m03,manual,,,Asia/Shanghai",
]
print(json.dumps({"csv": header + "\n" + "\n".join(rows) + "\n"}))
PY
)"

for m in m01 m02 m03; do
  post run-binding "{\"bindingId\": \"ftp-binding-$m\", \"lookbackDays\": 1}"
done

# --- delivery evidence: ledger deliveries, file checks, target rows ---------
"$VPY" - "$PORT" "$OUT_WIN" "$STAMP" <<PY
import json, os, sqlite3, sys, time, urllib.request

port, out, stamp = sys.argv[1], sys.argv[2], sys.argv[3]
expected = {"target-m01": 3, "target-m02": 3, "target-m03": 2}

def get(path):
    with urllib.request.urlopen(f"http://127.0.0.1:{port}{path}", timeout=10) as response:
        return json.load(response)

deadline = time.time() + 90
delivered = {}
while time.time() < deadline:
    center = get("/api/query/industrial/execution-center")["data"]
    delivered = {d["targetId"]: d for d in center.get("deliveries", [])
                 if d["targetId"] in expected and d["status"] == "Succeeded"}
    if len(delivered) == len(expected):
        break
    time.sleep(1)
missing = set(expected) - set(delivered)
assert not missing, f"deliveries not Succeeded: missing={missing}, got={delivered}"
for target, count in expected.items():
    assert delivered[target]["records"] == count, (target, delivered[target])

checks = get("/api/query/industrial/file-checks")["data"]
for target, count in expected.items():
    check = next((c for c in checks if c["targetId"] == target and c["status"] == "OK"), None)
    assert check, f"no OK file check for {target}: {checks}"
    assert check["fileRows"] == count and check["parsedRows"] == count \
        and check["databaseRows"] == count, (target, check)

# The bytes really crossed FTP into the local cache and into the target DB.
# The cache preserves the remote relative path: cacheRoot/M01/<stamp>.csv.
for machine in ("m01", "m02", "m03"):
    cached = os.path.join(out, "ftp-cache", f"ftp-{machine}",
                          machine.upper(), f"{stamp}.csv")
    assert os.path.isfile(cached), f"FTP cache copy missing: {cached}"
target_db = os.path.join(out, "runtime", "industrial-target.db")
assert os.path.isfile(target_db), target_db
with sqlite3.connect(target_db) as db:
    counts = {}
    for table, count in (("records_m01", 3), ("records_m02", 3), ("records_m03", 2)):
        counts[table] = db.execute(f"SELECT COUNT(*) FROM {table}").fetchone()[0]
        assert counts[table] == count, (table, counts[table], count)
    reading = db.execute(
        "SELECT COUNT(*) FROM records_m01 WHERE reading = 42").fetchone()[0]
    assert reading == 1, reading
    preamble = db.execute(
        "SELECT COUNT(*) FROM records_m03 WHERE work_order = 'WO-FTP-0042'").fetchone()[0]
    assert preamble == 2, preamble
    headerless = db.execute(
        "SELECT COUNT(*) FROM records_m02 WHERE temperature > 23.4 AND status = 'OK'"
    ).fetchone()[0]
    assert headerless == 2, headerless
print("ftp e2e assertions OK:", counts)
PY

# Published only after every assertion above succeeded; the evidence JSON is
# the verbatim artifact for the PR-04 acceptance row.
head_sha=$(git -C "$ROOT" rev-parse HEAD)
"$VPY" - "$ROOT" "$head_sha" "$FTP_PORT" "$STAMP" <<'PY'
import datetime, json, os, sys

repo, head_sha, ftp_port, stamp = sys.argv[1:5]
evidence = {
    "status": "passed",
    "runner": os.environ.get("COMPUTERNAME", "local"),
    "workflow": "ftp-e2e",
    "job": "real-ftp-collection",
    "completedAt": datetime.datetime.now(datetime.timezone.utc)
        .strftime("%Y-%m-%dT%H:%M:%SZ"),
    "headSha": head_sha,
    "conclusion": "success",
    "runId": f"local-{stamp}",
    "url": f"file://{os.path.abspath(os.path.join(repo, 'artifacts', 'ftp-result.json'))}",
    "command": "bash industrial/e2e-ftp.sh",
    "server": f"real FTP server (pyftpdlib) on 127.0.0.1:{ftp_port}, auth credential via vault",
    "corpus": f"on-site CSV corpus stamped {stamp}: header CSV (M01), "
              "headerless CSV with ColumnN columnMap (M02), preamble key-value "
              "work-order CSV (M03)",
    "assertions": [
        "industrial/test-resource reports ok=true over the real socket for all three ftp resources",
        "published workflows run through bindings and the single Elsa execution chain",
        "ledger deliveries Succeeded with exact record counts (3/3/2)",
        "file checks OK with file/parsed/database row triple equal per target",
        "downloaded bytes present in the local FTP cache",
        "target SQLite tables records_m01/m02/m03 hold the exact delivered rows "
        "(reading=42, work_order=WO-FTP-0042, typed headerless columns)",
    ],
    "note": "Real FluentFTP client against a real FTP server; files enter the SAME "
            "identity -> snapshot -> stage -> delivery -> ledger pipeline as local files. "
            "No mock FTP, no second execution path.",
}
with open(os.path.join(repo, "artifacts", "ftp-result.json"), "w", encoding="utf-8") as handle:
    json.dump(evidence, handle, ensure_ascii=False, indent=2)
PY

echo "==> real FTP E2E passed: $URL (ftp://127.0.0.1:${FTP_PORT}, corpus stamp ${STAMP})"
