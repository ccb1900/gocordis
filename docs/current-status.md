# Current Status — Gocordis .NET

This is the **only** place for current branch, entry commands, verified counts and known gaps. `README.md` is the front door. Everything under `docs/migration/` is archive except `existence-audit.md` and `completeness-ledger.md`; never read old SHAs or counts from the archive as current state.

- **Branch**: `dotnet` (tracks `origin/dotnet`).
- **Code / evidence**: latest verified commit `53aebc4a`; it splits the 3758-line ElsaAdapter into 14 domain files (PublishedNodeExecutor as a real top-level class; the component partial by shell/schedules/binding-scheduler/runs/recovery; WorkflowBinding, SinkRecordPartitioner, ElsaDefinitionConverter and friends in their own files), documents the single activity-resolution chain, and closes the data-edge contract (typed port classification everywhere, plugin PublishRecords contract, CustomNodeActivity publish path, loud failure for unhandled node types, MULTIPLE_RECORD_OUTPUTS gate, fan-out retry isolation test); the local full report runs at that commit. On top of the desktop shell and consistency checks it closes the Kettle-review P1: runtime input resolution reads only wired data edges, file resolution is transitive with no global fallback, and publish gates reject graphs whose data path never reaches a producer (`NO_DATA_SOURCE_PATH`) or with more than one data root (`MULTIPLE_DATA_ROOTS`). It also resolves the remaining UI-semantics debts: binding trigger is the single scheduling authority, the binding table is server-paged, target-browse/file deep links are request-scoped and server-resolved, `businessKey` was removed, the designer run is labeled 调试运行 with a binding-usage notice, and binding profiles surface their override semantics. The binding-scheduler dispatch gate now fires 100 bindings (concurrency ceiling, isolated failure, pause/backfill semantics) while the 800-row registry scale stays covered by bulk-import and browser evidence; the SSE stream tests carry a 30 s load budget for fully-parallel gate runs. The Oracle sink (the last Go sink-target gap) is implemented with ODP.NET, file-key backbone, batched MERGE write modes and 11g-safe identifiers, with real local Oracle XE 11g evidence (3/3: idempotent append, typed file-key registry with business group, 250-row multi-window batch); its binding acceptance row still awaits the CI evidence run. Real SQL Server, MySQL, Windows UNC, browser UNC and multi-target recovery evidence remains bound to `f1bd44f8154fd2605fd758c7f9243040413e9b8a`; those strict acceptance rows stay non-passed until new external evidence is produced. The evidence workflows now emit `artifacts/*-result.json` themselves from `context.sha`, so rebinding is a CI run plus a verbatim artifact commit, never a hand edit.
- **Rules / manuals**: `AGENTS.md`, `docs/guide/csharp-developer-manual.md`, `docs/guide/user-manual.md`.

## Product entry

```bash
dotnet run --project src/Gocordis.Platform -- \
  --manifest <gocordis.app.json> --store <plugins-dir> [--address http://127.0.0.1:8170] [--host web] \
  [--allow-remote] [--allowed-host <host>] [--trust development|trusted-only] [--public-key <pem>] [--validate-only]
```

Web is the only runnable host; WinForms/Avalonia are render-plan profiles. Console is split into `web/console-runtime` (library), a thin `web/console` shell, and three protected builtin plugin frontends for WebConsole, ControlPlaneUi and InsightUi. Their built ESMs are tracked so a fresh checkout runs without npm.

The Windows desktop shell is `src/Gocordis.Desktop` (+ platform-neutral `Gocordis.Desktop.Core`). It starts the same `PlatformApplication` in-process, exposes a tray menu (open console, restart, data/log folders, per-user autostart, desktop shortcut, exit), writes `%LOCALAPPDATA%\Gocordis\logs\desktop.log`, and uses a per-user mutex/pipe so a second double-click opens the existing console. First run creates `Gocordis.lnk` and the `HKCU\...\Run\GocordisDesktop` value. It does not add a second Runtime, Registry, page table or native UI host. Build with `dotnet build src/Gocordis.Desktop`; publish with `tools/release/publish-desktop.ps1`; acceptance checklist in `docs/guide/desktop.md`.

## Runnable loops

```bash
bash samples/SpatiotemporalShowcase/build-and-run.sh /tmp/gocordis-showcase
bash samples/PluginDeveloperWorkflow/e2e.sh /tmp/gocordis-plugin-dev
bash samples/KoishiShowcase/build-and-run.sh /tmp/gocordis-koishi
```

These are the real packaged-product loops: plugins are packed into `.gocordis-plugin`, installed and run through the generic Platform host. See each sample README for verification steps.

## Verification commands

Incremental:

```bash
BASE=<commit> DRY_RUN=1 bash tools/release/fast-check.sh
BASE=<commit> bash tools/release/fast-check.sh
```

Final gate:

```bash
bash tools/release/test-report.sh artifacts/test-report      # canonical serial entry
bash tools/release/parallel-gate.sh artifacts/test-report    # parallel accelerator (~5.5 min vs ~16 min)
```

`artifacts/test-report/report.json` / `report.md` are the single executable fact source. The accelerator runs the same suite commands in parallel lanes and reassembles them under the serial suite names (build+test pairs and the split integration halves are concatenated in a fixed order; every folded dotnet lane logs with `console;verbosity=normal` so the story evidence survives), and it runs the report generator extracted verbatim from the serial script, so acceptance semantics cannot drift. Go baseline drift check (`docs/migration/verify-baseline.sh`) is archive comparison only. Test-owned temp directories and Playwright diagnostics are reaped after `test-report.sh` / `parallel-gate.sh` / `fast-check.sh`; set `GOCORDIS_KEEP_TEST_ARTIFACTS=1` to retain them for manual debugging.

## Current architecture invariants

- Three dependency layers stay distinct: package dependency (`PluginDependency` + store planner), contract dependency (host-sealed shared assembly), capability dependency (`Inject()/Provide()` + Core reconciliation). Assembly is declaration-led.
- One host-owned `CapabilityCatalog` allocates `ICapabilityKey` per `(Namespace, Name)` for Managed/WASM/Process. Version is compatibility metadata, not identity.
- One Runtime, one Registry, one decision/effect loop. No second workflow engine: Elsa is the only industrial execution path.
- Industrial code organization is gated: non-host projects never reference a composition root, and the UI plugin consumes stage cleanup through shared contracts rather than a concrete ALC-local type.
- Industrial query wire shapes are locked by shared fixtures consumed by both C# assertions and the real frontend parsers; frontend dist and backend queries move in the same commit.
- Official extensions publish `Key<I…>` from their own contracts assemblies via Provider Components; `SharedAssemblyRegistry.Seal` is the only host approval entry for managed shared contracts.
- Backends: Managed is trusted in-process code (ALC is not a sandbox); Process and WASM are isolation boundaries with their own allowlists and limits.
- Package signatures are provenance, not an install-trust chain.
- Trust default is local development; remote scopes need a host `ConsoleAccessPolicy`.

## Industrial collector (current)

- Product objects: `Workflow`, `FileProfile`, `CollectionBinding`, Ledger, StageOutputStore. `CollectionBinding` is the relation entity for machine × file profile × workflow version; it carries its own resources, trigger and parameters. A FileProfile can declare its own file registry table so different business groups sharing one target resource do not mix registry rows; profile mapping/required are injected into canonical reader→sink graphs when an old template lacks transform nodes.
- Explicit machine-profile combinations are first-class (`preview-combinations` / `create-combinations`) with row/column batch selection, itemized source-aware preview and create confirmation; Cartesian bulk generation, exclusions and CSV import remain compatibility paths.
- Source resolution uses one local/UNC/FTP contract: `Resource.MachineId` first, `sourceResourcePattern` fallback. Execution/file lists push page windows into ledger SQL; projections carry exact `runId`/`collectionId`/`collectionFileId` for diagnosis.
- Manual and scheduled binding runs share one enabled boundary for machine and file profile. File profiles keep immutable version history; a binding can follow the shared current version or pin an exact version, and each run snapshot preserves the resolved definition. Deleting a profile clears its history so a reused id cannot inherit stale definitions.
- Sources: local, UNC/SMB with a workflow-scoped session, FTP/FTPS, and `file` trigger for single-file polling. SFTP is not implemented.
- Formats: header/no-header, CSV-shaped `.log`/`.txt` via the shared reader broker and `reader.csv`, content metadata rules, trial parsing from pasted samples; real `.log` chain reaches the persisted target. GBK/GB18030/Big5/UTF-16 resolve through `EncodingCatalog`; unknown encodings fail explicitly instead of silently falling back to UTF-8. FileProfile supports structured typed columns, aliases, duplicate-header occurrence, headerCheck strict/warn and autoColumns; the quick wizard emits source→reader→mapping→validate→sink so later FileProfile edits take effect.
- Business date: local yesterday; automatic bounded catch-up, manual chunked history; `Maintenance` is terminal, `NoData` is re-probed inside a binding-configurable `lateProbeDays` window (default 30) and the ledger now closes the reprobe loop; `reopen-date` never overwrites `Succeeded`; binding UI can mark maintenance and reopen dates.
- Reliability: content-addressed immutable snapshots, streamed Stage integrity, target-level claim/lease/retry, strict LIFO effect unwind, failure-node diagnosis. Delivery failures now mark their sink/archive node as Failed so the designer's red edge and locate action stay meaningful.
- Consistency evidence: after a run the completed files are re-measured from their immutable snapshots and compared with the parsed ledger row count and the target sink rows. The latest verdict per (file, target) is stored in `FileChecks` (`OK` / `Warning` / `Mismatch` / `Error` / `Skipped`); `industrial/file-checks` and the file-detail page expose rows/columns/unmapped fields. A mismatch is evidence only: it never changes run status, delivery status or retry. `industrial/verify-run` re-checks a run against its exact definition snapshot, and a binding can set `verifyAfterCollect=false`.
- Designer UX: “适应画布/居中” live in one view menu; the global “已对齐 …” toast is removed; snapline and grid snapping remain.
- UI information architecture: 12 page definitions / 10 visible menu items; 采集任务 merged into 采集绑定 (trigger column + actions), 采集历史 merged into 执行中心 and 文件处理; 快速采集 remains a hidden route reached from 采集绑定; the established-binding table is server-paged (20 rows, server-side filter and whole-registry impact summary), so >1000 bindings are not loaded into the browser; file detail links cross-page by `runId/fileId`. All pages remain `industrial.ui` contributions through `RegisterUiPageAsync`/`RegisterUiRouteAsync`; no shell-side page registry was added.
- Scheduling authority: a workflow referenced by any binding yields its template-level schedule/file trigger to the binding trigger. The workflow timer suppresses such workflows; binding schedules remain the one automatic-run authority. Manual designer/direct runs are unchanged.
- Dataflow closure (Kettle-review P1): runtime input resolution reads only wired data edges (`DataInputs` filters the trigger `control` port); files resolve transitively to the discovering source node and the global "every file in the run" fallback is removed. Two publish gates now close the masked-shape hole: `NO_DATA_SOURCE_PATH` (a data node whose declared path reaches no producer) and `MULTIPLE_DATA_ROOTS` (the Elsa flowchart schedules one root, so multi-root graphs are rejected at publish instead of silently dropping a branch; multi-source collection stays one binding per source). Multiple data inputs remain a declared union — per-file delivery scoping is preserved by `SinkRecordPartitioner`.
- Request-scoped browser results: target browsing and preview commands publish results under `industrial/preview-result/{requestId}`; there is no process-global target-browse result. The legacy `businessKey` node property was removed because row identity is the Go `file_key`/`row_number` or four-key skeleton, not a second business-key index.
- Field deployment: `Industrial.PackagedHost` has a `net10.0-windows` target with Windows service lifecycle; `industrial/deploy/` provides config template, static gate and install/uninstall scripts; see `industrial/docs/operations/field-deployment.md`. SCM execution itself still needs Windows runner evidence.
- Database targets: SQLite, SQL Server, PostgreSQL, MySQL and Oracle now share the Go `file_key` backbone, typed `columnTypes` parameters, per-business file registry, row-count inspection and bounded multi-row windows (Oracle batches a 100-row MERGE; SQLite/PostgreSQL/MySQL 200 rows, SQL Server 100). Local real-server tests passed for SQL Server 2022 (6/6), PostgreSQL 16 (4/4), MySQL 8.4 (3/3) and Oracle XE 11g (3/3) on 2026-12-03; external evidence rows still need rebinding after the commit.

## Known boundaries

- WinForms/Avalonia native hosts, remote plugin marketplace, Koishi runtime features, hot-reload/debug without packing: deferred. The Windows tray shell is implemented and compiles, but its real tray/autostart/shortcut behavior still needs Windows runner evidence; macOS cannot execute it.
- Process/WASM have different boundaries and are not interchangeable “sandboxes”; only `endpoint` value kind is implemented cross-backend.
- Observation replay can terminate with `SequenceTooOldException`; identity is process-local except for catalog-backed cross-backend keys.
- The theorem matrices are executable scenario evidence, not mathematical proofs; C38 remains the single accepted paper difference.
- Industrial UI still has deferred items listed in `docs/ui-interaction-audit.md`; do not treat them as implemented. All Go sink targets are implemented (Oracle via Oracle.ManagedDataAccess with quoted-uppercase identifiers and hash-shortened index names for the 30-character identifier cap); the remaining sink gap is none — external CI evidence rows still need their first run.
- `seedResource=true` remains a dev/test fixture that writes a default resource during capability activation; production config must leave it false/unset. It is not used by the packaged product path or field deployment, but it is still a configuration-contract deviation rather than a Cordis product capability.

## Current gate

`bash tools/release/parallel-gate.sh artifacts/test-report` on `53aebc4a`: **1198 passed / 24 skipped / 0 failed suites / 0 unparsed / 0 not-executed suites** in **4 min 57 s** wall time (serial equivalent ~16 min; the accelerator produces the same suite rows and the same acceptance distribution as the serial script — verified against the recorded `5740bfca` report). Every local suite is green. The skips are the opt-in external rows (SQL Server 6, MySQL 3, Windows UNC 1, Windows process/PG-e2e project) plus the 3 new Oracle sink facts that opt in via `GOCORDIS_ORACLE_CONNECTION`. Separately, this code line was run against real local containers on 2026-12-03: SQL Server 2022 **6/6**, PostgreSQL 16 **4/4**, MySQL 8.4 **3/3**, Oracle XE 11g **3/3**. External evidence is still bound to `f1bd44f8`; the acceptance rows therefore remain non-passed at the current commit, and the Oracle acceptance row stays `blocked` until its CI evidence run. The workflows now emit their own evidence JSON from `context.sha` — trigger a run, download the artifacts, commit them verbatim; never hand-edit SHAs.

## Doc layers

0. **Product baseline**: `docs/product-requirements.md` and `docs/ui-interaction-audit.md`.
1. **Engineering spec**: `AGENTS.md`, `docs/guide/csharp-developer-manual.md`.
2. **Current status**: this file and `README.md`.
3. **Paper chapter matrix**: `docs/paper/chapter-coverage-matrix.md`; C01–C40 remain the separate semantic/test ledger.
4. **Current classification**: `docs/migration/existence-audit.md`, `docs/migration/completeness-ledger.md`.
5. **Archive**: the rest of `docs/migration/` and historical top-level Go-era specs/reviews listed in `docs/README.md`.
