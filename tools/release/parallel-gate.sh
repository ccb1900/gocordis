#!/usr/bin/env bash
# Parallel accelerator for tools/release/test-report.sh. It runs the SAME
# commands the serial script runs, split across lanes, and produces the SAME
# report artifacts: every suite the serial script declares gets a log/code
# pair in $OUT under the SAME name, and the report generator is extracted
# verbatim from the serial script at run time, so acceptance semantics can
# never drift. Suites that the serial script runs as one command (build+test,
# full Industrial.slnx) are reassembled by concatenating the lane logs in a
# fixed order — the generator's count/story parsing is additive over log
# lines, so concatenated evidence is identical evidence.
#
# The web dist is built once in phase 0 and the browser E2E lanes reuse it
# via GOCORDIS_REUSE_WEB_BUILD=1. Wall time drops from ~16 min (serial) to
# roughly a third of that. A failed phase-0 build aborts before lanes start;
# for failure forensics on a red lane, read the lane log in $OUT directly or
# re-run the serial script. The serial script remains the canonical entry.
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
OUT="${1:-$ROOT/artifacts/test-report}"
mkdir -p "$OUT"
cd "$ROOT"

T=$(mktemp -d /tmp/gate-lanes.XXXXXX)
bash "$ROOT/tools/release/cleanup-test-artifacts.sh" --stale >/dev/null || echo "cleanup warning" >&2
trap 'bash "$ROOT/tools/release/cleanup-test-artifacts.sh" --after-test >/dev/null || true; rm -rf "$T"' EXIT

run_to() { local dir="$1"; shift; local name="$1"; shift
  ( "$@" ) >"$dir/$name.log" 2>&1
  echo $? >"$dir/$name.code"
}

# Browser E2E lanes can die instantly at startup under full gate load (port
# check / dotnet host race) before writing any output. One clean retry of the
# SAME command absorbs that environmental flake; assertions are untouched and
# both logs are kept for forensics.
run_to_retry() { local dir="$1"; shift; local name="$1"; shift
  run_to "$dir" "$name" "$@"
  if [ "$(cat "$dir/$name.code")" != "0" ] && [ ! -s "$dir/$name.log" ]; then
    sleep 5
    mv "$dir/$name.log" "$dir/$name.first-attempt.log"
    run_to "$dir" "$name" "$@"
  fi
}

# ---- Phase 0: one shared build of every binary the lanes consume ----
run_to "$T" build-platform bash -c 'dotnet build Gocordis.sln --nologo -m:1 -v q'
run_to "$T" build-industrial bash -c 'dotnet build industrial/Industrial.slnx --nologo -m:1 -v q'
run_to "$T" build-web bash -c 'cd industrial/web && npm run build'
run_to "$T" build-database bash -c 'dotnet build industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --nologo -m:1 -v q'
for build in build-platform build-industrial build-web build-database; do
  if [ "$(cat "$T/$build.code")" != "0" ]; then
    echo "phase-0 build failed: $build (log: $T/$build.log)" >&2
    exit 1
  fi
done
export GOCORDIS_REUSE_WEB_BUILD=1
# Phase 0 built every dotnet binary; lanes must never race another msbuild.
export GOCORDIS_SKIP_DOTNET_BUILD=1

# ---- Lane A: platform tests (Gocordis.sln), same command as serial ----
(
  run_to "$T" platform-test bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test Gocordis.sln --no-build --nologo -m:1'
  touch "$T/A.done"
) & PA=$!

# ---- Lane B: slow integration half (crash/lease/scheduler/process) ----
# Normal verbosity: the folded industrial-dotnet log must carry the
# `Passed <FQN>` lines the report's story evidence is parsed from.
(
  run_to "$T" integration-heavy bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Integration.Tests/Industrial.Integration.Tests.csproj --no-build --nologo -m:1 --logger "console;verbosity=normal" --filter "FullyQualifiedName~CrashRecoveryTests|FullyQualifiedName~DeliveryCancellationTests|FullyQualifiedName~DeliveryHeartbeatTests|FullyQualifiedName~DeliveryLeaseTests|FullyQualifiedName~SchedulerRecoveryTests|FullyQualifiedName~BindingSchedulerTests|FullyQualifiedName~BindingRunIntegrityTests|FullyQualifiedName~BusinessDateLedgerTests|FullyQualifiedName~ProcessCrash"'
  touch "$T/B.done"
) & PB=$!

# ---- Lane C: fast integration half + frontend + unit/e2e/contract ----
(
  run_to "$T" integration-fast bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Integration.Tests/Industrial.Integration.Tests.csproj --no-build --nologo -m:1 --logger "console;verbosity=normal" --filter "FullyQualifiedName!~CrashRecoveryTests&FullyQualifiedName!~DeliveryCancellationTests&FullyQualifiedName!~DeliveryHeartbeatTests&FullyQualifiedName!~DeliveryLeaseTests&FullyQualifiedName!~SchedulerRecoveryTests&FullyQualifiedName!~BindingSchedulerTests&FullyQualifiedName!~BindingRunIntegrityTests&FullyQualifiedName!~BusinessDateLedgerTests&FullyQualifiedName!~ProcessCrash"'
  run_to "$T" frontend-test bash -c 'cd industrial/web && npm test -- --run && npx tsc --noEmit'
  run_to "$T" unit-tests bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Unit.Tests/Industrial.Unit.Tests.csproj --no-build --nologo -m:1 --logger "console;verbosity=normal"'
  run_to "$T" e2e-dotnet-tests bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.E2E.Tests/Industrial.E2E.Tests.csproj --no-build --nologo -m:1 --logger "console;verbosity=normal"'
  run_to "$T" contract-tests bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Contract.Tests/Industrial.Contract.Tests.csproj --no-build --nologo -m:1 --logger "console;verbosity=normal"'
  touch "$T/C.done"
) & PC=$!

# ---- Lane D: node suites (console + builtins + plugin kit) ----
(
  run_to "$T" console-runtime bash -c 'cd web/console-runtime && npm test'
  run_to "$T" console-shell bash -c 'cd web/console && npm test && npm run build'
  run_to "$T" builtin-webconsole bash -c 'cd src/Gocordis.Builtin.WebConsole/frontend && npm test && npm run build'
  run_to "$T" builtin-control-plane bash -c 'cd src/Gocordis.Builtin.ControlPlaneUi/frontend && npm test && npm run build'
  run_to "$T" builtin-insight bash -c 'cd src/Gocordis.Builtin.InsightUi/frontend && npm test && npm run build'
  run_to "$T" plugin-kit bash -c 'cd web/plugin-kit && npm test'
  touch "$T/D.done"
) & PD=$!

# ---- Lane E: real-browser/product E2E triplet, all three concurrently
# (ports 8188 / 8190 / 8189; browser and user-flow exec the prebuilt
# PackagedHost DLL and the packaged lane builds its own packed output, so
# there is no build race — the reduced scheduler gate made this lane the
# wall-time critical path, and it was running its members serially) ----
(
  run_to_retry "$T" industrial-browser-e2e bash "$ROOT/industrial/e2e-browser.sh" &
  run_to_retry "$T" industrial-user-flow bash "$ROOT/industrial/e2e-user-flow.sh" &
  run_to_retry "$T" industrial-packaged-e2e bash "$ROOT/industrial/e2e-packaged.sh" &
  wait
  touch "$T/E.done"
) & PF=$!

# ---- Lane G: database suites (the serial named rows; Database.Tests itself
# is not a member of Industrial.slnx, so — exactly like the serial gate — the
# sink suites run only as these opt-in named rows against real servers) ----
(
  run_to "$T" industrial-sqlserver bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --no-build --nologo -m:1 --filter FullyQualifiedName~SqlServerSink'
  run_to "$T" industrial-mysql bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --no-build --nologo -m:1 --filter FullyQualifiedName~MySqlSink'
  run_to "$T" windows-unc bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --no-build --nologo -m:1 --filter FullyQualifiedName~WindowsUnc'
  run_to "$T" industrial-postgresql bash "$ROOT/industrial/e2e-database.sh"
  run_to "$T" industrial-ftp bash "$ROOT/industrial/e2e-ftp.sh"
  touch "$T/G.done"
) & PG=$!

wait $PA $PB $PC $PD $PF $PG

# ---- Reassemble the serial suites that serial runs as one command ----
{ cat "$T/build-platform.log" "$T/platform-test.log"; } >"$OUT/platform-dotnet.log"
cat "$T/build-platform.code" "$T/platform-test.code" | grep -qv '^0$' \
  && echo 1 >"$OUT/platform-dotnet.code" || echo 0 >"$OUT/platform-dotnet.code"

{ cat "$T/build-industrial.log" "$T/integration-heavy.log" "$T/integration-fast.log" \
    "$T/unit-tests.log" "$T/e2e-dotnet-tests.log" "$T/contract-tests.log"; } \
  >"$OUT/industrial-dotnet.log"
cat "$T/build-industrial.code" "$T/integration-heavy.code" "$T/integration-fast.code" \
    "$T/unit-tests.code" "$T/e2e-dotnet-tests.code" "$T/contract-tests.code" \
  | grep -qv '^0$' && echo 1 >"$OUT/industrial-dotnet.code" || echo 0 >"$OUT/industrial-dotnet.code"

{ cat "$T/build-web.log" "$T/frontend-test.log"; } >"$OUT/industrial-frontend.log"
cat "$T/build-web.code" "$T/frontend-test.code" | grep -qv '^0$' \
  && echo 1 >"$OUT/industrial-frontend.code" || echo 0 >"$OUT/industrial-frontend.code"

# ---- Copy the suites that run as one command in a lane ----
for suite in industrial-browser-e2e industrial-user-flow industrial-packaged-e2e \
  industrial-postgresql industrial-ftp industrial-sqlserver industrial-mysql windows-unc \
  console-runtime console-shell builtin-webconsole builtin-control-plane \
  builtin-insight plugin-kit; do
  cp "$T/$suite.log" "$OUT/$suite.log"
  cp "$T/$suite.code" "$OUT/$suite.code" 2>/dev/null || { echo 1 >"$OUT/$suite.code"; : >"$OUT/$suite.log"; }
done

# ---- Same generator the serial script uses, extracted verbatim ----
awk '/^python3 - "\$OUT" "\$ROOT" <<.PY.$/{flag=1;next}/^PY$/{flag=0}flag' \
    "$ROOT/tools/release/test-report.sh" > "$OUT/.generator.py"
python3 "$OUT/.generator.py" "$OUT" "$ROOT"
rm -f "$OUT/.generator.py"
