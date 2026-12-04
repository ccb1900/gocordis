#!/usr/bin/env bash
# One executable fact source for local verification. Every suite writes its own
# log; the generated JSON/Markdown report is the only place counts are recorded.
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
# Reap stale temp dirs before the run, and every test-owned temp dir after it.
# Evidence under artifacts/ and package caches are never touched. Set
# GOCORDIS_KEEP_TEST_ARTIFACTS=1 to retain diagnostics manually.
bash "$ROOT/tools/release/cleanup-test-artifacts.sh" --stale >/dev/null || echo "cleanup warning" >&2
trap 'bash "$ROOT/tools/release/cleanup-test-artifacts.sh" --after-test >/dev/null || true' EXIT
OUT="${1:-$ROOT/artifacts/test-report}"
mkdir -p "$OUT"
cd "$ROOT"

run() {
  local name="$1"; shift
  echo "==> $name"
  set +e
  ( "$@" ) >"$OUT/$name.log" 2>&1
  echo $? >"$OUT/$name.code"
  set -e
}

run platform-dotnet bash -c 'dotnet build Gocordis.sln --nologo -m:1 -v q && DOTNET_ROLL_FORWARD=LatestMajor dotnet test Gocordis.sln --nologo --no-build -m:1'
run industrial-dotnet bash -c 'dotnet build industrial/Industrial.slnx --nologo -m:1 -v q && DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/Industrial.slnx --nologo --no-build -m:1 --logger "console;verbosity=normal"'
run industrial-frontend bash -c 'cd industrial/web && npm test -- --run && npx tsc --noEmit && npm run build'
run industrial-browser-e2e bash industrial/e2e-browser.sh
run industrial-user-flow bash industrial/e2e-user-flow.sh
run industrial-packaged-e2e bash industrial/e2e-packaged.sh
run industrial-postgresql bash industrial/e2e-database.sh
run industrial-ftp bash industrial/e2e-ftp.sh
run industrial-sqlserver bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --nologo -m:1 --filter FullyQualifiedName~SqlServerSink'
run industrial-mysql bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --nologo -m:1 --filter FullyQualifiedName~MySqlSink' 
run windows-unc bash -c 'DOTNET_ROLL_FORWARD=LatestMajor dotnet test industrial/tests/Industrial.Database.Tests/Industrial.Database.Tests.csproj --nologo -m:1 --filter FullyQualifiedName~WindowsUnc'
run console-runtime bash -c 'cd web/console-runtime && npm test'
run console-shell bash -c 'cd web/console && npm test && npm run build'
run builtin-webconsole bash -c 'cd src/Gocordis.Builtin.WebConsole/frontend && npm test && npm run build'
run builtin-control-plane bash -c 'cd src/Gocordis.Builtin.ControlPlaneUi/frontend && npm test && npm run build'
run builtin-insight bash -c 'cd src/Gocordis.Builtin.InsightUi/frontend && npm test && npm run build'
run plugin-kit bash -c 'cd web/plugin-kit && npm test'

python3 - "$OUT" "$ROOT" <<'PY'
import json
import pathlib
import re
import sys

out = pathlib.Path(sys.argv[1])
root = pathlib.Path(sys.argv[2])
suites = []
logs = {}
for code_path in sorted(out.glob("*.code")):
    name = code_path.stem
    log = re.sub(r"\x1b\[[0-9;]*m", "", (out / f"{name}.log").read_text(errors="replace"))
    logs[name] = log
    exit_code = int(code_path.read_text().strip())
    dotnet = [int(x) for x in re.findall(r"(?:Passed|Skipped)!\s+-\s+Failed:\s+\d+,\s+Passed:\s+(\d+)", log)]
    # normal-verbosity VSTest prints one "Passed: N" line per test assembly
    dotnet += [int(x) for x in re.findall(r"^\s*Passed:\s+(\d+)\s*$", log, re.M)]
    vitest = [int(x) for x in re.findall(r"Tests\s+(\d+)\s+passed", log)]
    node = [int(x) for x in re.findall(r"^ℹ pass (\d+)$", log, re.M)]
    playwright = [int(x) for x in re.findall(r"^\s*(\d+)\s+passed(?:\s*,|\s+\(|\s*$)", log, re.M)]
    skipped = [int(x) for x in re.findall(r"(?:Passed|Skipped)!.*?Skipped:\s*(\d+)", log)]
    skipped += [int(x) for x in re.findall(r"^\s*\d+\s+passed\b.*?\b(\d+)\s+skipped\b", log, re.M)]
    counts = dotnet + vitest + node + playwright
    suites.append({
        "suite": name,
        "exitCode": exit_code,
        # executionStatus is the suite gate; countStatus is independent so a
        # passing shell-driven suite is never mistaken for "0 tests passed".
        "executionStatus": "passed" if exit_code == 0 else "failed",
        "countStatus": "parsed" if counts else "unparsed",
        # null means the suite ran successfully but its log has no parseable
        # per-test count (shell-driven E2E). Exit code remains the gate.
        "passed": sum(counts) if counts else None,
        "skipped": sum(skipped),
        "log": f"{name}.log",
    })

import subprocess
commit = subprocess.run(["git", "rev-parse", "HEAD"], cwd=root,
                        capture_output=True, text=True).stdout.strip()

def load_evidence(filename, blocker):
    path = out.parent / filename
    if not path.exists():
        return {"status": "blocked", "url": blocker, "bound": False}
    evidence = json.loads(path.read_text())
    # External evidence is only proof for the commit that actually ran it and
    # only when the recorded GitHub conclusion really succeeded.
    concluded = evidence.get("conclusion") == "success" and bool(evidence.get("runId")) and bool(evidence.get("url"))
    evidence["bound"] = evidence.get("headSha") == commit and concluded
    if not evidence["bound"]:
        evidence["status"] = "not-executed"
    return evidence

unc_evidence = load_evidence("windows-unc-result.json", "artifacts/windows-unc-blocker.md")
sqlserver_evidence = load_evidence("sqlserver-result.json", "artifacts/sqlserver-blocker.md")
mysql_evidence = load_evidence("mysql-result.json", "artifacts/mysql-blocker.md")
unc_browser_evidence = load_evidence("windows-unc-browser-result.json", "artifacts/windows-unc-browser-blocker.md")
if not pathlib.Path(out.parent / "oracle-blocker.md").exists():
    (out.parent / "oracle-blocker.md").write_text(
        "Oracle real-server evidence has not been produced yet.\n", encoding="utf-8")
multi_target_evidence = load_evidence("multi-target-result.json", "artifacts/multi-target-blocker.md")
oracle_evidence = load_evidence("oracle-result.json", "artifacts/oracle-blocker.md")
if not pathlib.Path(out.parent / "windows-scm-blocker.md").exists():
    (out.parent / "windows-scm-blocker.md").write_text(
        "Windows real-machine SCM/ACL evidence has not been produced yet.\n", encoding="utf-8")
scm_evidence = load_evidence("windows-scm-result.json", "artifacts/windows-scm-blocker.md")
ftp_evidence = load_evidence("ftp-result.json", "artifacts/ftp-blocker.md")
expected_suites = re.findall(r"^run (\S+)", (root / "tools/release/test-report.sh").read_text(), re.M)
not_executed = [name for name in expected_suites if not (out / f"{name}.code").exists()]

# Key business stories are mapped to concrete test names. The report marks a
# mapped row passed only when ALL required tests appear as `Passed <FQN>` in the
# industrial-dotnet normal-verbosity log AND that suite exited 0. With no parsed
# passed-test lines the rows fail closed instead of falling back to exit codes.
STORY_TESTS = {
    "business-date": [
        "BusinessDateLedgerTests.BusinessTimezoneBoundaryUsesLocalYesterdayAndValidatesOverrides",
        "BusinessDateLedgerTests.AutomaticBindingRunNeverCollectsTheOpenBusinessDate",
        "BusinessDateLedgerTests.PlannerUsesHolesKnownFailuresAndBoundedCatchUp",
        "BusinessDateLedgerTests.MaintenanceDateIsAuditableAndCanBeReopened",
        "BusinessDateLedgerTests.PlannerReprobesNoDataButNotMaintenance",
        "BusinessDateLedgerTests.CompletedNoDataRemainsAuditableAndIsReprobed",
        "BusinessDateLedgerTests.NoDataOutsideLateWindowIsTerminal",
        "BusinessDateLedgerTests.NoDataDateCanBeReclaimedAndCompletedWhenTheLateFileArrives",
        "BusinessDateLedgerTests.ReopenDateDoesNotOverwriteASucceededDate",
        "BusinessDateLedgerTests.BindingLateProbeDaysBoundsNoDataReprobe",
    ],
    "immutable-snapshot": [
        "ImmutableDataConsistencyTests.SnapshotRejectsAFileChangedAfterDiscovery",
        "ImmutableDataConsistencyTests.ReaderSeesTheSnapshotBytesEvenWhenTheOriginalChanges",
        "ImmutableDataConsistencyTests.MaintenanceLockIsExclusiveAndBlocksConcurrentCleanup",
        "ImmutableDataConsistencyTests.OrphanSnapshotIsReclaimedAfterTheRetentionWindow",
        "BindingRunIntegrityTests.RetryAfterOriginalFileDeletedUsesTheImmutableSnapshot",
    ],
    "run-path": [
        "BindingRunIntegrityTests.RunCollectionCommandIsRemovedAndOnlyElsaRunsACollection",
        "IndustrialUiPluginTests.CollectionRunsGoThroughElsaAndTheSharedLedger",
    ],
    "lease-heartbeat": [
        "DeliveryHeartbeatTests.HeartbeatRenewsOnIntervalAndCompletesSlowOperation",
        "DeliveryHeartbeatTests.FailedRenewalCancelsTheOperationAndSurfacesTheLoss",
        "DeliveryHeartbeatTests.SlowSinkDeliveryKeepsItsLeaseValidAndCompletes",
        "DeliveryHeartbeatTests.FailedRenewalAbortsTheSlowSinkAndLeavesTheClaimFenced",
        "ImmutableDataConsistencyTests.ExecutionHeartbeatRenewsAndCompletesSlowWork",
        "ImmutableDataConsistencyTests.ExecutionHeartbeatActuallyExtendsLedgerLease",
        "ImmutableDataConsistencyTests.HeartbeatWillNotStartAlreadyLostExecutionLease",
        "ImmutableDataConsistencyTests.ExecutionHeartbeatLossCancelsSlowWorkAndSurfacesFailure",
        "DeliveryHeartbeatTests.HeartbeatRenewsOnIntervalAndCompletesSlowOperation",
        "DeliveryHeartbeatTests.FailedRenewalCancelsTheOperationAndSurfacesTheLoss",
        "DeliveryLeaseTests.LeaseRenewalExtendsOnlyTheCurrentClaim",
        "DeliveryLeaseTests.ConcurrentClaimsProduceExactlyOneValidToken",
    ],
    "stage-integrity": [
        "StageOutputStoreTests.RoundTripReturnsExactlyTheCommittedRecordsWithAnIntegritySidecar",
        "StageOutputStoreTests.TruncatedCommittedSpoolThrowsDuringEnumerationInsteadOfReturningFewerRecords",
        "StageOutputStoreTests.CorruptedJsonLineThrowsWithItsLineNumber",
        "StageOutputStoreTests.TerminalInstanceStageIsCleanedAfterRetention",
        "StageOutputStoreTests.NonTerminalInstanceStageIsRetained",
        "StageOutputStoreTests.MissingOrCorruptSpoolDoesNotBreakCleanup",
        "StageOutputStoreTests.OrphanSpoolsAndPartialsAreReclaimedAfterSafetyWindow",
        "StageMaintenanceCommandTests.StageMaintenanceKeepsSpoolWhenAFailedDeliveryCanStillRetry",
    ],
    "format-broker": [
        "FileProfileRuntimeTests.SharedReaderBrokerRoutesLogExtension",
        "FileProfileRuntimeTests.SharedReaderBrokerRoutesTextExtension",
        "FileProfileRuntimeTests.LogFileProfileRunsThroughThePublishedWorkflowToTheTarget",
    ],
    "industrial-boundaries": [
        "IndustrialBoundaryTests.NonHostProjectsDoNotReferenceAHost",
        "IndustrialBoundaryTests.DomainProjectsDoNotReferenceExecutionOrPlugins",
        "IndustrialBoundaryTests.HostsAreTheOnlyCompositionRoots",
        "IndustrialBoundaryTests.PluginsConsumeStageMaintenanceThroughTheSharedContract",
    ],
    "industrial-dto-contract": [
        "IndustrialDtoContractTests.ExecutionCenterWireShapeMatchesTheSharedFixture",
        "IndustrialDtoContractTests.FileDetailsWireShapeMatchesTheSharedFixture",
    ],
    "multi-target-recovery": [
        "CrashRecoveryTests.TwoTargetMidWriteCrashResumesAndRetriesOnlyTheIncompleteTarget",
        "CrashRecoveryTests.DeliveryRetryReusesPublishedMappingAndValidation",
        "LedgerCorrectnessTests.RetryCanTargetOneFailedDelivery",
        "LedgerCorrectnessTests.SuccessfulRetryRollsUpFileStatus",
        "CollectionPipelineTests.ArchiveFailureIsRetriedWithoutRepeatingDatabaseDelivery",
    ],
    "unc-session": [
        "UncLeaseTests.TwoConsumersShareOneSessionUntilBothRelease",
        "UncLeaseTests.CredentialConflictIsReportedExplicitly",
        "UncLeaseTests.ConcurrentAcquireCannotReuseASessionWhoseCancelIsInFlight",
        "ImmutableDataConsistencyTests.SourceSessionScopeLeasesEverySourceResource",
        "ImmutableDataConsistencyTests.FailedLaterLeaseReleasesAlreadyAcquiredSessions",
    ],
    "maintenance-coordination": [
        "ImmutableDataConsistencyTests.MaintenanceLockIsExclusiveAndBlocksConcurrentCleanup",
        "ImmutableDataConsistencyTests.ActiveExecutionBlocksCleanupAndIsReleasedWithTheLease",
        "ImmutableDataConsistencyTests.ActiveCleanupBlocksExecutionUntilReleased",
        "ImmutableDataConsistencyTests.CleanupLeaseLostWhenAnExecutionLeaseAppears",
    ],
    "segmented-history": [
        "BusinessDateLedgerTests.BusinessTimezoneBoundaryUsesLocalYesterdayAndValidatesOverrides",
        "BusinessDateLedgerTests.AutomaticBindingRunNeverCollectsTheOpenBusinessDate",
        "BusinessDateLedgerTests.ManualHistoryRangeRunsInResumableChunksAcrossLongOutages",
        "BusinessDateLedgerTests.LongHistoryRangeResumesAcrossRestartWithoutDuplicateDeliveries",
    ],
    "binding-run-policy": [
        "BindingRunIntegrityTests.ManualBindingRunRejectsDisabledMachine",
        "BindingRunIntegrityTests.ManualBindingRunRejectsDisabledFileProfile",
    ],
    "query-paging": [
        "IndustrialQueryPaginationTests.PagedQueriesTruncateResultsWithoutChangingUnderlyingData",
    ],
    "source-resolution": [
        "CollectionBindingTests.AssociatedSourceResourceWinsOverPatternAndAppearsInPreview",
        "CollectionBindingTests.FtpAssociatedSourceWinsOverPatternAndAppearsInPreview",
    ],
    "profile-version": [
        "BindingRunIntegrityTests.PinnedFileProfileVersionRunsTheHistoricalDefinition",
        "FileProfileVersionTests.RemovingAProfileClearsItsVersionHistoryBeforeIdReuse",
    ],
}
STORY_ROWS = {
    "ledger identity describes the exact bytes read: immutable content-addressed snapshot is created before the file enters the ledger and survives recovery": "immutable-snapshot",
    "snapshot hash is computed as a stream and snapshots are cleaned only from ledger-proven fully delivered files with no active runs": "immutable-snapshot",
    "crash-orphaned snapshots are reclaimed after a safe retention window and maintenance runs automatically on the existing timer": "immutable-snapshot",
    "local and UNC discovery use one quiet-period + hash + re-stat rule; credentialed SMB session spans the whole workflow": "unc-session",
    "every source node resource gets its own workflow-scoped session and the profile-aware discovery contract cannot silently downgrade": "unc-session",
    "concurrent claims, lease renewal and staged-file identity guard": "lease-heartbeat",
    "ledger claim/lease/retry state machine": "lease-heartbeat",
    "stage output resume and EF migrations": "stage-integrity",
    "log and text extensions use the shared reader broker and reach the persisted target": "format-broker",
    "industrial plugin graph keeps composition roots at the hosts and consumes cleanup through shared contracts": "industrial-boundaries",
    "industrial query DTO fixtures are consumed by both C# assertions and the real frontend parsers": "industrial-dto-contract",
    "multi-target partial failure retries only the failed target and preserves successful targets": "multi-target-recovery",
    "snapshot cleanup is coordinated with workflow start/recovery through the ledger maintenance lock; concurrent cleanup cannot delete a snapshot a new run will use": "maintenance-coordination",
    "partial source-session acquisition failure releases already-held leases; source nodes are identified by node contract": "unc-session",
    "business-date ledger: bounded catch-up, known-failure/hole retry, auditable NoData/maintenance and succeeded-date finality": "business-date",
    "long downtime recovery is bounded and never recollects terminal dates; exact retry reuses the persisted bound definition": "segmented-history",
    "manual and scheduled binding runs enforce machine and profile enabled at the same execution boundary": "binding-run-policy",
    "bounded execution/file query windows are applied in the ledger database and keep exact run/file identities": "query-paging",
    "local, UNC and FTP source resources share one association-first resolution contract": "source-resolution",
    "file profile versions are immutable history, a binding can pin an exact version with a run snapshot, and deletion clears history before id reuse": "profile-version",
}
industrial_code = next((s["exitCode"] for s in suites if s["suite"] == "industrial-dotnet"), 1)
# console;verbosity=normal prints "  Passed Namespace.Class.Method [duration]".
passed_tests = set(re.findall(r"^\s*Passed\s+(\S+)", logs.get("industrial-dotnet", ""), re.M))
# Playwright prints "✓  12 e2e/spec.spec.ts:34:1 › test title".
def clean_browser_title(title):
    return re.sub(r"\s+\(\d+(?:\.\d+)?(?:ms|s)\)$", "", title)

passed_browser = {(spec, clean_browser_title(title)) for spec, title in re.findall(
    r"✓\s+\d+\s+(e2e/\S+?):\d+:\d+ › (.+)", logs.get("industrial-browser-e2e", ""))}
browser_code = next((s["exitCode"] for s in suites if s["suite"] == "industrial-browser-e2e"), 1)

def browser_gate(required):
    seen = [item for item in required if item in passed_browser]
    ok = bool(passed_browser) and len(seen) == len(required) and browser_code == 0
    evidence = "industrial-browser-e2e.log; " + "; ".join(
        f"{spec}::{title}={'passed' if (spec, title) in seen else 'MISSING'}"
        for spec, title in required)
    return ("passed" if ok else "failed"), evidence

def story_gate(key):
    required = list(dict.fromkeys(STORY_TESTS[key]))
    seen = [name for name in required
            if any(passed == name or passed.endswith("." + name) for passed in passed_tests)]
    ok = bool(passed_tests) and len(seen) == len(required) and industrial_code == 0
    evidence = "industrial-dotnet.log; " + "; ".join(
        f"{name}={'passed' if name in seen else 'MISSING'}" for name in required)
    if key == "multi-target-recovery":
        bound = multi_target_evidence.get("status") == "passed" and multi_target_evidence.get("bound", False)
        ok = ok and bound
        evidence += (f"; multi-target-real-E2E={'passed' if bound else 'MISSING'}"
                     f" ({multi_target_evidence.get('url', 'artifacts/multi-target-blocker.md')})")
    return ("passed" if ok else "failed"), evidence

report = {
    "generatedAt": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
    "source": "tools/release/test-report.sh",
    "commit": commit,
    "statusVocabulary": ["passed", "skipped", "not-executed", "unparsed", "failed"],
    "suites": suites,
    "totals": {
        "passed": sum(s["passed"] or 0 for s in suites),
        "skipped": sum(s["skipped"] for s in suites),
        "failedSuites": [s["suite"] for s in suites if s["exitCode"] != 0],
        "unparsedSuites": [s["suite"] for s in suites if s["passed"] is None],
        "notExecutedSuites": not_executed,
    },
    "environmentBlockers": [],
    "windowsUnc": unc_evidence,
    "sqlServer": sqlserver_evidence,
    "mySql": mysql_evidence,
    "windowsUncBrowser": unc_browser_evidence,
    "multiTargetRecovery": multi_target_evidence,
    "acceptance": [
        {"requirement": "real-browser designer E2E", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log"},
        {"requirement": "blank-environment browser-only full flow (resources, graph, run, failure injection, repair, retry)", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-user-flow")["exitCode"] == 0 else "failed", "evidence": "industrial-user-flow.log; industrial/web/e2e/full-flow.spec.ts"},
        {"requirement": "browser user stories: create workflow, configure/test resource, manage credential, read execution center and retry action", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/user-stories.spec.ts"},
        {"requirement": "bounded execution/file query windows are applied in the ledger database and keep exact run/file identities", "status": "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "manual and scheduled binding runs enforce machine and profile enabled at the same execution boundary", "status": "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "local, UNC and FTP source resources share one association-first resolution contract", "status": "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "file profile versions are immutable history, a binding can pin an exact version with a run snapshot, and deletion clears history before id reuse", "status": "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "schedule trigger configuration and automatic cron run", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/user-stories.spec.ts"},
        {"requirement": "backfill preview before execution", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/user-stories.spec.ts"},
        {"requirement": "CSV imports for machines, file profiles and bindings with schedule/manual trigger policy persisted across restart", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ConfigurationImportTests.CsvImportsTriggerPolicyVersionUpgradeAndRestartPersist; industrial-browser-e2e.log; industrial/web/e2e/scale-e2e.spec.ts"},
        {"requirement": "Excel (.xlsx) batch import for machines, FileProfiles and CollectionBindings from the browser", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ExcelImportTests.ExcelWorkbooksImportMachinesProfilesAndBindings; industrial-browser-e2e.log; industrial/web/e2e/excel-e2e.spec.ts"},
        {"requirement": "Windows real-machine SCM/ACL acceptance: sc.exe create/start/stop/delete, AUTO_START, 0.3s stop mapped to PlatformApplication, NT SERVICE virtual account + per-service SID + icacls grants, uninstall cleanup", "status": "passed" if scm_evidence.get("status") == "passed" and next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else scm_evidence.get("status", "not-executed"), "passingResult": scm_evidence.get("url") if scm_evidence.get("status") == "passed" else None, "evidence": "industrial/e2e-windows-scm.ps1; artifacts/windows-scm-result.json"},
        {"requirement": "on-site CSV corpus (header / headerless columnMap / preamble key-value) through a real FTP server and client across credential vault, resources, profiles, published workflows, bindings and the single ledger/stage/delivery pipeline", "status": "passed" if ftp_evidence.get("status") == "passed" and next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else ftp_evidence.get("status", "not-executed"), "passingResult": ftp_evidence.get("url") if ftp_evidence.get("status") == "passed" else None, "evidence": "industrial/e2e-ftp.sh; industrial-ftp.log; artifacts/ftp-result.json"},
        {"requirement": "Per-backend credential parsing and authentication: SQLite/UNC/PostgreSQL/MySQL/SQL Server", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and all(evidence.get("status") == "passed" for evidence in (unc_evidence, sqlserver_evidence, mysql_evidence)) else "failed", "evidence": "CredentialBackendTests; PostgreSqlSinkTests.PostgreSqlSinkIsIdempotentAgainstARealServer; SqlServerSinkTests; MySqlSinkTests; WindowsUncIntegrationTests; artifacts/windows-unc-result.json; artifacts/sqlserver-result.json; artifacts/mysql-result.json"},
        {"requirement": "Template config package declares formatVersion and dependency manifest and rejects secret-bearing packages", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ConfigPackageTests.TemplatePackageDeclaresVersionDependenciesAndParameters; industrial/export-config; industrial/import-config"},
        {"requirement": "Blank-environment browser chain creates machine, credential and resource, tests the connection and reads a real file", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-user-flow")["exitCode"] == 0 else "failed", "evidence": "industrial-user-flow.log; industrial/web/e2e/full-flow.spec.ts; industrial/e2e-user-flow.sh"},
        {"requirement": "Windows runner browser E2E: blank environment, UI-created UNC machine/credential/resource, real file read, rotation uses new credential, referenced resource deletion refused", "status": unc_browser_evidence.get("status", "not-executed") if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "passingResult": unc_browser_evidence.get("url") if unc_browser_evidence.get("status") == "passed" else None, "evidence": "artifacts/windows-unc-browser-result.json; " + unc_browser_evidence.get("url", "artifacts/windows-unc-browser-blocker.md") + "; industrial/e2e-unc-browser.ps1; industrial/web/e2e/unc-browser-e2e.spec.ts; ResourceReferenceGuardTests"},
        {"requirement": "80 machines x 10 file profiles generate 800 bindings, not 800 workflows, with pause/backfill/diagnostics in the browser", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/scale-e2e.spec.ts; industrial-dotnet.log; ConfigurationImportTests.BindingBackfillRunsThePublishedTemplateWithBoundResources; CollectionBindingTests"},
        {"requirement": "binding cron occurrences dispatch with a bounded concurrency limit and isolated per-binding failures (100-fire scheduler gate; 800-row registry scale in bulk-import evidence)", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BindingSchedulerTests.HundredBindingsScheduleWithBoundedConcurrencyAndIsolatedFailure; CollectionBindingTests.BulkBindingsCreateEightHundredRowsWithoutCopyingWorkflows; industrial/binding-scheduler-status"},
        {"requirement": "template version impact control upgrades existing bindings only to published versions and survives restart", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ConfigurationImportTests.CsvImportsTriggerPolicyVersionUpgradeAndRestartPersist; industrial-browser-e2e.log; industrial/web/e2e/user-stories.spec.ts"},
        {"requirement": "file-level processing detail and classified failure diagnosis", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/user-stories.spec.ts"},
        {"requirement": "node configuration reaches runtime (CSV delimiter/header/id/time; SQL write strategy)", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "Designer alignment guides, grid snapping, copy/paste, edge reconnect/delete and orthogonal routing", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/designer-advanced.spec.ts; graph-model alignmentGuides"},        {"requirement": "FileProfile runtime contract drives file pattern, parsing, mapping and required-field validation", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; FileProfileRuntimeTests.FileProfileDrivesPatternParsingMappingAndValidation; WorkflowBinding.ApplyFileProfile"},
        {"requirement": "business-date ledger: bounded catch-up, known-failure/hole retry, auditable NoData/maintenance and succeeded-date finality", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BusinessDateLedgerTests.PlannerUsesHolesKnownFailuresAndBoundedCatchUp; BusinessDateLedgerTests.BindingRunRecordsBusinessDateOutcomes; BusinessDateLedgerTests.CompletedNoDataRemainsAuditableAndIsReprobed; CollectionDates ledger"},
        {"requirement": "file-level idempotency and failure ledger: per-file/per-target claims, failure classification and retry rollup", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; LedgerCorrectnessTests; RecoveryTests.MidStreamFailureIsRetriedWithoutDuplicateRows; CollectionFileEntity/FileDelivery ledger"},
        {"requirement": "FileProfile discovery layouts: date directories, date filenames, flat mode and late-file business date from path", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; IndustrialSemanticsTests.ProfileDiscoveryFiltersDateDirectoriesAndFilenames; IndustrialSemanticsTests.DateDirectoryOverridesLateFileMtime; FileProfileDiscovery.Apply"},
        {"requirement": "FileProfile is the runtime authority for discovery, metadata extraction and post-write verification", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; IndustrialSemanticsTests.MappingAppliesMetadataRulesFromSourceIdentity; FileProfileRuntimeTests; SqliteRecordSink readback verification"},
        {"requirement": "long downtime recovery is bounded and never recollects terminal dates; exact retry reuses the persisted bound definition", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BusinessDateLedgerTests.PlannerUsesHolesKnownFailuresAndBoundedCatchUp; BindingParameterTests.BindingResolvesTemplateParametersAndRunParameters (persisted DefinitionJson); CollectionLedger.SetRunDefinitionAsync/GetRunDefinitionAsync"},
        {"requirement": "collection audit: per-run outcome isolation, bound snapshot recovery, business-date failure re-probe and scheduler error survival", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BindingRunIntegrityTests; ElsaAdapter RunOutcome; ElsaPersistedExecution definitionHash"},
        {"requirement": "collection audit: honest finalization, unbounded delivery retry, headerless CSV, pre-hash stability, duplicate-id writes and date-token parsing", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; FinalizationAndRetryLedgerTests; HeaderlessCsvAndDateTokenTests; FileDiscoveryStabilityTests; SqliteSinkDuplicateTests; BindingPreviewAccountingTests"},
        {"requirement": "collection audit: strict UI command failure, credential unbind, atomic import validation, per-request preview and safe file samples", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/audit-fixes-e2e.spec.ts; industrial-dotnet.log; IndustrialUiComponent preview/import validation; web/console strict hubCommand"},
        {"requirement": "late dated-directory file with stale mtime is discovered through the real source path and collected for its business date", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BindingRunIntegrityTests.LateFileInDatedDirectoryIsDiscoveredThroughTheRealSourcePath; ProfileFileDiscovery business-date-before-range order"},
        {"requirement": "local and UNC discovery use one quiet-period + hash + re-stat rule; credentialed SMB session spans the whole workflow", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; FileDiscoveryStabilityTests; FileStability.CreateStableIdentityAsync; industrial/e2e-unc-browser.ps1 no-preexisting-mapping guard; ElsaAdapter workflow-scoped LeaseScopeAsync"},
        {"requirement": "ledger identity describes the exact bytes read: immutable content-addressed snapshot is created before the file enters the ledger and survives recovery", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ImmutableDataConsistencyTests; ImmutableFileSnapshot; BatchFileRef.SnapshotPath; RelocateAsync snapshot identity"},
        {"requirement": "every source node resource gets its own workflow-scoped session and the profile-aware discovery contract cannot silently downgrade", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; SourceSessionScope; ImmutableDataConsistencyTests.SourceSessionScopeLeasesEverySourceResource; IFileSource profile/businessDates overload is abstract"},
        {"requirement": "partial source-session acquisition failure releases already-held leases; source nodes are identified by node contract", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ImmutableDataConsistencyTests.FailedLaterLeaseReleasesAlreadyAcquiredSessions; IndustrialNodeKinds.IsSource; SourceSessionScope"},
        {"requirement": "snapshot hash is computed as a stream and snapshots are cleaned only from ledger-proven fully delivered files with no active runs", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ImmutableFileSnapshot SHA256.HashDataAsync; SnapshotMaintenance; industrial/maintain-snapshots; industrial/snapshot-status; BindingRunIntegrityTests.LateFileInDatedDirectoryIsDiscoveredThroughTheRealSourcePath"},
        {"requirement": "snapshot cleanup is coordinated with workflow start/recovery through the ledger maintenance lock; concurrent cleanup cannot delete a snapshot a new run will use", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; CollectionLedger.TryClaimMaintenanceAsync/ReleaseMaintenanceAsync; MaintenanceCoordination gate/execution/cleanup leases; ImmutableDataConsistencyTests.MaintenanceLockIsExclusiveAndBlocksConcurrentCleanup"},
        {"requirement": "one execution/cleanup protocol covers normal runs, recovery, retry, snapshot cleanup and stage cleanup; execution leases heartbeat and lost leases abort execution; lost cleanup leases stop deletion", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ImmutableDataConsistencyTests.ActiveExecutionBlocksCleanupAndIsReleasedWithTheLease; ImmutableDataConsistencyTests.ActiveCleanupBlocksExecutionUntilReleased; ImmutableDataConsistencyTests.CleanupLeaseLostWhenAnExecutionLeaseAppears; ImmutableDataConsistencyTests.ExecutionHeartbeatRenewsAndCompletesSlowWork; ImmutableDataConsistencyTests.ExecutionHeartbeatLossCancelsSlowWorkAndSurfacesFailure; ElsaAdapter RunWorkflowAsync/RecoverAllAsync/RetryDeliveryAsync"},
        {"requirement": "manual history backfill longer than one year is segmented and resumable without widening automatic catch-up", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BusinessDateLedgerTests.ManualHistoryRangeRunsInResumableChunksAcrossLongOutages; BusinessDatePlanner.DefaultCatchUpDays=30; BusinessDatePlanner.MaxExplicitHistoryDays=366 per chunk"},
        {"requirement": "crash-orphaned snapshots are reclaimed after a safe retention window and maintenance runs automatically on the existing timer", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; SnapshotMaintenance orphan scan; ImmutableDataConsistencyTests.OrphanSnapshotIsReclaimedAfterTheRetentionWindow; IndustrialUiComponent TimerKeys.Service IntervalOwned"},
        {"requirement": "source nodes are identified by declared node-role contract rather than node type strings", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; NodeDescriptor.Role; IndustrialNodesComponent source/sink roles; SourceSessionScope.IsSourceNode"},
        {"requirement": "Credential secret inputs are password controls and never render typed secrets", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/user-stories.spec.ts; CredentialConsole Input.Password"},
        {"requirement": "CSV import supports quoted commas, escaped quotes and embedded newlines", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; CsvImportTests.QuotedCsvFieldsRoundTripThroughMachineImport; CsvHelper Tabular"},
        {"requirement": "Machine deletion is refused while a CollectionBinding still references it", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ResourceReferenceGuardTests.MachineReferencedByBindingCannotBeDeleted"},
        {"requirement": "Binding console uses one control per field, row/column batch selection, itemized server preview and create confirmation", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; BindingConsole relation matrix and preview confirmation"},
        {"requirement": "Keyboard paste preserves full node configuration and config package supports file download/upload", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/designer-advanced.spec.ts; BindingConsole package file input"},

        {"requirement": "Node fields explain labels/defaults/examples, resource status and create entry, and located config errors", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/designer-advanced.spec.ts; industrial-dotnet.log; workflow-model validateWorkflow"},
        {"requirement": "Template SourceResource/FileProfile/TargetResource parameters and binding run parameters resolve per run", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; BindingParameterTests.BindingResolvesTemplateParametersAndRunParameters; industrial-browser-e2e.log; industrial/web/e2e/parameters-e2e.spec.ts"},
        {"requirement": "Import preview, row-level error report, conflict detection and exception rules for bulk bindings", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 and next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ImportPreviewTests.RowErrorsAndExclusionsAreReportedBeforeImport; industrial-browser-e2e.log; industrial/web/e2e/import-preview-e2e.spec.ts"},
        {"requirement": "resource edit preserves connection config and credential binding", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; IndustrialUiPluginTests"},
        {"requirement": "delivery retry reuses published mapping and validation", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; CrashRecoveryTests.DeliveryRetryReusesPublishedMappingAndValidation"},
        {"requirement": "multi-run retry resolves delivery→run→Elsa instance and never reuses another run's stages", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; CrashRecoveryTests.DeliveryRetryResumesTheRunThatOwnsTheFailedDelivery (two different files, first run's delivery and rows unchanged)"},
        {"requirement": "schedule fires separate claim from completion, compensate missed fires and recover failed fires", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; SchedulerRecoveryTests.MissedScheduleFiresAreRetriedAfterFailureAndRecovery; DeliveryLeaseTests.ScheduleFireLifecycleSeparatesClaimCompletionAndRecovery"},
        {"requirement": "G6 native gestures: palette drag-drop, port drag connect, node move, canvas pan, save/reload", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-browser-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-browser-e2e.log; industrial/web/e2e/designer-gestures.spec.ts"},
        {"requirement": "schedule fire claim is durable and at-most-once across restarts", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; DeliveryLeaseTests.ScheduleFireIsClaimedAtMostOnceAcrossRestarts"},
        {"requirement": "backfill preview uses published sink target set", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; ElsaPocTests.BackfillPreviewUsesPublishedSinkTargets"},
        {"requirement": "newly added sink backfills historical files without duplicating existing targets", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; CrashRecoveryTests.PublishANewSinkBackfillsOnlyThatTargetForHistoricalFiles"},
        {"requirement": "shared sink write options (writeMode/businessKey) reach all database sinks", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; SinkWriteOptionsTests"},
        {"requirement": "Windows UNC/SMB execution on this macOS host", "status": "not-executed", "evidence": "external windows-latest runner row below is the acceptance evidence; local suite records an explicit skip"},
        {"requirement": "UI interaction audit: staged binding flow with collapsed advanced fields, non-Cartesian relation matrix, itemized source-aware preview with create confirmation, group filter and production-reader trial parsing", "status": "failed", "evidence": "industrial-browser-e2e.log"},
        {"requirement": "real packaged-plugin E2E", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-packaged-e2e")["exitCode"] == 0 else "failed", "evidence": "industrial-packaged-e2e.log"},
        {"requirement": "PostgreSQL integration", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-postgresql")["exitCode"] == 0 else "failed", "evidence": "industrial-postgresql.log"},
        {"requirement": "SQL Server real-server integration", "status": sqlserver_evidence.get("status", "not-executed"), "passingResult": sqlserver_evidence.get("url") if sqlserver_evidence.get("status") == "passed" else None, "evidence": "artifacts/sqlserver-result.json; " + sqlserver_evidence.get("url", "artifacts/sqlserver-blocker.md"), "runner": "ubuntu-latest", "script": ".github/workflows/database-evidence.yml"},
        {"requirement": "MySQL real-server integration", "status": mysql_evidence.get("status", "not-executed"), "passingResult": mysql_evidence.get("url") if mysql_evidence.get("status") == "passed" else None, "evidence": "artifacts/mysql-result.json; " + mysql_evidence.get("url", "artifacts/mysql-blocker.md"), "runner": "ubuntu-latest", "script": ".github/workflows/database-evidence.yml"},
        {"requirement": "Windows UNC/SMB integration", "status": unc_evidence.get("status", "blocked"), "passingResult": unc_evidence.get("url") if unc_evidence.get("status") == "passed" else None, "evidence": "artifacts/windows-unc-result.json; " + unc_evidence.get("url", "artifacts/windows-unc-blocker.md"), "runner": "windows-latest", "script": "industrial/e2e-windows-unc.ps1"},
        {"requirement": "Oracle real-server integration", "status": oracle_evidence.get("status", "not-executed"), "passingResult": oracle_evidence.get("url") if oracle_evidence.get("status") == "passed" else None, "evidence": "artifacts/oracle-result.json; " + oracle_evidence.get("url", "artifacts/oracle-blocker.md"), "runner": "ubuntu-latest", "script": ".github/workflows/database-evidence.yml"},
        {"requirement": "real OS process kill mid-write resumes original instance and retries only incomplete delivery", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; industrial/tests/Industrial.ProcessCrashFixture"},
        {"requirement": "two-target mid-write crash resumes original instance and retries only incomplete delivery", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "concurrent claims, lease renewal and staged-file identity guard", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "ledger claim/lease/retry state machine", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "stage output resume and EF migrations", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "log and text extensions use the shared reader broker and reach the persisted target", "status": "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "industrial plugin graph keeps composition roots at the hosts and consumes cleanup through shared contracts", "status": "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "industrial query DTO fixtures are consumed by both C# assertions and the real frontend parsers", "status": "failed", "evidence": "industrial-dotnet.log; industrial-frontend.log; industrial/web/test-fixtures"},
        {"requirement": "multi-target partial failure retries only the failed target and preserves successful targets", "status": "passed" if multi_target_evidence.get("status") == "passed" and next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "passingResult": multi_target_evidence.get("url") if multi_target_evidence.get("status") == "passed" else None, "evidence": "industrial-dotnet.log; CrashRecoveryTests.TwoTargetMidWriteCrashResumesAndRetriesOnlyTheIncompleteTarget; CrashRecoveryTests.DeliveryRetryReusesPublishedMappingAndValidation; LedgerCorrectnessTests.RetryCanTargetOneFailedDelivery; LedgerCorrectnessTests.SuccessfulRetryRollsUpFileStatus; CollectionPipelineTests.ArchiveFailureIsRetriedWithoutRepeatingDatabaseDelivery; artifacts/multi-target-result.json; artifacts/multi-target-blocker.md"},
        {"requirement": "stage cleanup cannot bypass the unified cleanup lease; preflight and delivery share one immutable file handle; crash orphans are reclaimed", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log; StageOutputStore.CleanupAsync requires MaintenanceLease; StageOutputStore.ReadAsync validate+deliver on one FileStream; StageOutputStoreTests.OrphanSpoolsAndPartialsAreReclaimedAfterSafetyWindow"},
        {"requirement": "disconnect and large-file recovery", "status": "passed" if next(s for s in suites if s["suite"] == "industrial-dotnet")["exitCode"] == 0 else "failed", "evidence": "industrial-dotnet.log"},
        {"requirement": "unified test report", "status": "passed", "evidence": "tools/release/test-report.sh"},
    ],
}
# Apply the named-test gates only to mapped stories; every other acceptance row
# keeps its existing gate. Two stories that previously had no explicit row are
# added with the same strict gate.
for item in report["acceptance"]:
    key = STORY_ROWS.get(item["requirement"])
    if key is not None:
        item["status"], item["evidence"] = story_gate(key)
for key, requirement in [
    ("run-path", "run path unification: legacy run-collection command is removed; collections run only through Elsa and the shared ledger"),
    ("stage-integrity", "stage data lifecycle: terminal-instance stages are reclaimed after retention, non-terminal stages stay, and corrupt/missing spools do not break maintenance"),
]:
    status, evidence = story_gate(key)
    report["acceptance"].append({
        "requirement": requirement, "status": status, "evidence": evidence})

for item in report["acceptance"]:
    if item["requirement"].startswith("UI interaction audit:"):
        item["status"], item["evidence"] = browser_gate([
            ("e2e/ux-audit.spec.ts", "relation matrix expresses non-Cartesian bindings through the UI"),
            ("e2e/ux-audit.spec.ts", "file profile trial run parses a real sample with the production reader"),
            ("e2e/ux-audit.spec.ts", "FTP resource form configures encryption and a safe default port"),
            ("e2e/ux-audit.spec.ts", "a single binding can be edited without changing its neighbours"),
            ("e2e/designer-selection.spec.ts", "designer supports real multi-selection, group edit and diagram JSON round-trip"),
            ("e2e/designer-failure.spec.ts", "designer marks the failed node and locates it after an in-page run"),
            ("e2e/designer-usability.spec.ts", "designer repairs collapsed layout, auto-arranges and supports history"),
            ("e2e/designer.spec.ts", "industrial product opens on the workflow list and links into a designer"),
        ])
expected_non_passed = {"Windows UNC/SMB execution on this macOS host"}
blocking_acceptance = [item["requirement"] for item in report["acceptance"]
                       if item["status"] != "passed" and
                       item["requirement"] not in expected_non_passed]

for item in report["acceptance"]:
    if item["requirement"] == "unified test report":
        item["status"] = "passed" if not report["totals"]["failedSuites"] and \
            not report["totals"]["notExecutedSuites"] and not blocking_acceptance else "failed"
        item["evidence"] = "tools/release/test-report.sh; totals=" + json.dumps(
            report["totals"], ensure_ascii=False)

(out / "report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n")
lines = ["# Local test report", "", f"Generated by `{report['source']}`.", "",
         f"Tested commit: `{report['commit']}`", "",
         "| Suite | Execution | Count | Passed | Skipped |", "|---|---|---|---:|---:|"]
for s in suites:
    passed = "unknown" if s["passed"] is None else str(s["passed"])
    lines.append(f"| {s['suite']} | {s['executionStatus']} | {s['countStatus']} | {passed} | {s['skipped']} |")
lines += ["", f"Total passed: **{report['totals']['passed']}**, skipped: **{report['totals']['skipped']}**.",
          f"Not executed: {', '.join(report['totals']['notExecutedSuites']) or 'none'}.",
          f"Unparsed suites (exit-code gated): {', '.join(report['totals']['unparsedSuites']) or 'none'}.",
          "", "| Acceptance requirement | Status | Evidence |", "|---|---|---|"]
for item in report["acceptance"]:
    lines.append(f"| {item['requirement']} | {item['status']} | {item['evidence']} |")
lines += ["", "Environment blockers:"]
lines += [f"- {item}" for item in report["environmentBlockers"]] or ["- none"]
(out / "report.md").write_text("\n".join(lines) + "\n")
print(json.dumps(report["totals"], ensure_ascii=False))
if report["totals"]["failedSuites"] or report["totals"]["notExecutedSuites"] or blocking_acceptance:
    print("blocking acceptance rows: " + ", ".join(blocking_acceptance))
    raise SystemExit(1)
PY
