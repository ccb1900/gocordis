#!/usr/bin/env bash
# Parallel accelerator for tools/release/test-report.sh. Runs the SAME suite
# commands with the SAME log/code artifacts and the SAME report generator —
# only the scheduling differs: independent suites run in parallel lanes so
# wall time drops from ~16 min to ~9 min. The serial script remains the
# canonical entry; this script writes byte-compatible artifacts into the same
# artifacts/test-report directory.
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
OUT="${1:-$ROOT/artifacts/test-report}"
mkdir -p "$OUT"
cd "$ROOT"

T=$(mktemp -d /tmp/gate-lanes.XXXXXX)
bash "$ROOT/tools/release/cleanup-test-artifacts.sh" --stale >/dev/null || echo "cleanup warning" >&2
trap 'bash "$ROOT/tools/release/cleanup-test-artifacts.sh --after-test >/dev/null || true; rm -rf "$T"' EXIT

# One shared log/code writer, byte-compatible with the serial run().
run_to() { local dir="$1"; shift; local name="$1"; shift
  ( "$@" ) >"$dir/$name.log" 2>&1
  echo $? >"$dir/$name.code"
}

# ---- Phase 0: build both solutions once, serially (shared src projects) ----
run_to "$T" phase0-build-a bash -c 'dotnet build Gocordis.sln --nologo -m:1 -v q'
BUILD_A=$(cat "$T/phase0-build-a.code")
run_to "$T" phase0-build-b bash -c 'dotnet build industrial/Industrial.slnx --nologo -m:1 -v q'
BUILD_B=$(cat "$T/phase0-build-b.code")

# Lane files: each lane writes its suites into a private dir, then we fold
# logs/codes into $OUT so partial lanes never look like missing suites.

# Lane 1 — platform tests (Gocordis.sln).
(
  run_to "$T" platform-dotnet bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test Gocordis.sln --no-build --nologo -m:1'
  touch "$T/lane1.done"
) & P1=$!

# Lane 2 — industrial tests + database suites (share Industrial.Core build).
(
  run_to "$T" industrial-dotnet bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/Industrial.slnx --no-build --nologo -m:1 --logger "console;verbosity=normal"'
  if [ "$BUILD_B" = "0" ]; then
    GOCORDIS_PG_CONNECTION="Host=127.0.0.1;Port=5432;Username=$(whoami);Database=postgres" \
      bash "$ROOT/industrial/e2e-database.sh" >"$OUT/industrial-postgresql.log" 2>&1
    echo $? >"$OUT/industrial-postgresql.code"
    DOTNET_ROLL_FORWARD=LatestMajor dotnet test "$ROOT/industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj" \
      --nologo -m:1 --filter FullyQualifiedName~SqlServerSink >"$OUT/industrial-sqlserver.log" 2>&1
    echo $? >"$OUT/industrial-sqlserver.code"
    DOTNET_ROLL_FORWARD=LatestMajor dotnet test "$ROOT/industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj" \
      --nologo -m:1 --filter FullyQualifiedName~MySqlSink >"$OUT/industrial-mysql.log" 2>&1
    echo $? >"$OUT/industrial-mysql.code"
    DOTNET_ROLL_FORWARD=LatestMajor dotnet test "$ROOT/industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj" \
      --nologo -m:1 --filter FullyQualifiedName~OracleSink >"$OUT/oracle.log" 2>&1
    echo $? >"$OUT/oracle.code"
    DOTNET_ROLL_FORWARD=LatestMajor dotnet test "$ROOT/industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj" \
      --nologo -m:1 --filter FullyQualifiedName~WindowsUnc >"$OUT/windows-unc.log" 2>&1
    echo $? >"$OUT/windows-unc.code"
  fi
  touch "$T/lane2.done"
) & P2=$!

# Lane 3 — node suites (frontend, console, builtins, plugin kit).
(
  run_to "$T" industrial-frontend bash -c 'cd industrial/web && npm test -- --run && npx tsc --noEmit && npm run build'
  run_to "$T" plugin-kit bash -c 'cd web/plugin-kit && npm test'
  run_to "$T" console-runtime bash -c 'cd web/console-runtime && npm test'
  run_to "$T" console-shell bash -c 'cd web/console && npm test && npm run build'
  run_to "$T" builtin-webconsole bash -c 'cd src/Gocordis.Builtin.WebConsole/frontend && npm test && npm run build'
  run_to "$T" builtin-control-plane bash -c 'cd src/Gocordis.Builtin.ControlPlaneUi/frontend && npm test && npm run build'
  run_to "$T" builtin-insight bash -c 'cd src/Gocordis.Builtin.InsightUi/frontend && npm test && npm run build'
  touch "$T/lane3.done"
) & P3=$!

# Lane 4 — real-browser/product E2E (need built binaries; ports 8188/8190/8189).
(
  run_to "$T" industrial-browser-e2e bash "$ROOT/industrial/e2e-browser.sh"
  run_to "$T" industrial-user-flow bash "$ROOT/industrial/e2e-user-flow.sh"
  run_to "$T" industrial-packaged-e2e bash "$ROOT/industrial/e2e-packaged.sh"
  touch "$T/lane4.done"
) & P4=$!

# DB suites need the DB.Tests binaries; run serially in lane 2 (done above).

wait $P1 $P2 $P3 $P4

# Fold lane artifacts into $OUT (never overwrite phase logs).
for lane in "$T"/lane*.done; do :; done
for f in "$T"/*.log; do
  name="$(basename "$f" .log)"
  cp "$f" "$OUT/$name.log"
  cp "$T/$name.code" "$OUT/$name.code" 2>/dev/null || echo 1 >"$OUT/$name.code"
done

# Oracle/DB suite logs live directly in $OUT already (lane 2). Ensure every
# expected suite has a code file, or the report marks it not-executed.
for suite in platform-dotnet industrial-dotnet industrial-frontend \
  industrial-browser-e2e industrial-user-flow industrial-packaged-e2e \
  industrial-postgresql industrial-sqlserver industrial-mysql oracle \
  windows-unc console-runtime console-shell builtin-webconsole \
  builtin-control-plane builtin-insight plugin-kit; do
  [ -f "$OUT/$suite.code" ] || echo 127 >"$OUT/$suite.code"
  [ -f "$OUT/$suite.log" ] || : >"$OUT/$suite.log"
done

# Run the SAME generator block the serial script uses, extracted verbatim so
# acceptance semantics can never drift between serial and parallel gates.
awk '/^python3 - "\$OUT" "\$ROOT" <<.PY.$/{flag=1;next}/^PY$/{flag=0}flag' \
    "$ROOT/tools/release/test-report.sh" > "$OUT/.generator.py"
python3 "$OUT/.generator.py" "$OUT" "$ROOT"
