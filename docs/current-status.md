# Current Status — Gocordis .NET

This is the **only** place for current branch, entry commands, verified counts and known gaps. `README.md` is the front door. Everything under `docs/migration/` is archive except `existence-audit.md` and `completeness-ledger.md`; never read old SHAs or counts from the archive as current state.

- **Branch**: `dotnet` (tracks `origin/dotnet`).
- **Phase**: Feature Freeze / acceptance. The single acceptance verdict, candidate SHA, P0 state and evidence binding live in [`docs/production-convergence.md`](production-convergence.md); [`docs/convergence-report.md`](convergence-report.md) is the earlier freeze report. No refactors, capability work, or parity changes are accepted on this branch — only release-gate items and P0/P1 defects.
- **Candidate (2026-12-06)**: `6f36e0ce`. `windows-dotnet` is green in 302 s wall time (frontend, `windows-tests`, four integration shards, industrial unit/contract/E2E in parallel); `database-evidence` (SQL Server, PostgreSQL, MySQL, Oracle, multi-target), `windows-unc` and `windows-unc-browser` are green on the same SHA, and their `artifacts/*-result.json` files are committed verbatim. Remaining open rows are P0-04/05/06/07/10 plus the deployment items in the convergence report.
- **Code / evidence**: the feature baseline was verified at `53aebc4a`; it splits the 3758-line ElsaAdapter into 14 domain files (PublishedNodeExecutor as a real top-level class; the component partial by shell/schedules/binding-scheduler/runs/recovery; WorkflowBinding, SinkRecordPartitioner, ElsaDefinitionConverter and friends in their own files), documents the single activity-resolution chain, and closes the data-edge contract (typed port classification everywhere, plugin PublishRecords contract, CustomNodeActivity publish path, loud failure for unhandled node types, MULTIPLE_RECORD_OUTPUTS gate, fan-out retry isolation test); the local full report runs at that commit. On top of the desktop shell and consistency checks it closes the Kettle-review P1: runtime input resolution reads only wired data edges, file resolution is transitive with no global fallback, and publish gates reject graphs whose data path never reaches a producer (`NO_DATA_SOURCE_PATH`) or with more than one data root (`MULTIPLE_DATA_ROOTS`). It also resolves the remaining UI-semantics debts: binding trigger is the single scheduling authority, the binding table is server-paged, target-browse/file deep links are request-scoped and server-resolved, `businessKey` was removed, the designer run is labeled 调试运行 with a binding-usage notice, and binding profiles surface their override semantics. The binding-scheduler dispatch gate now fires 100 bindings (concurrency ceiling, isolated failure, pause/backfill semantics) while the 800-row registry scale stays covered by bulk-import and browser evidence; the SSE stream tests carry a 30 s load budget for fully-parallel gate runs. The Oracle sink (the last Go sink-target gap) is implemented with ODP.NET, file-key backbone, batched MERGE write modes and 11g-safe identifiers, with real local Oracle XE 11g evidence (3/3: idempotent append, typed file-key registry with business group, 250-row multi-window batch); its binding acceptance row still awaits the CI evidence run. External acceptance evidence (SQL Server, MySQL, Oracle, Windows UNC, browser UNC, multi-target recovery) is bound to the current commit via CI-emitted `artifacts/*-result.json` files; the workflows re-emit them from `context.sha` on every dispatch, so rebinding is always a CI run plus a verbatim artifact commit, never a hand edit. Remaining unaccepted rows are the physically-impossible-on-macOS "Windows UNC/SMB execution on this macOS host" row and the deployment/field items below.
- **Rules / manuals**: `AGENTS.md`, `docs/guide/csharp-developer-manual.md`, `docs/guide/user-manual.md`.

## Product entry

```bash
dotnet run --project src/Gocordis.Platform -- \
  --manifest <gocordis.app.json> --store <plugins-dir> [--address http://127.0.0.1:8170] [--host web] \
  [--allow-remote] [--allowed-host <host>] [--trust development|trusted-only] [--public-key <pem>] [--validate-only]
```

Web is the only runnable host; WinForms/Avalonia are render-plan profiles. Console is split into `web/console-runtime` (library), a thin `web/console` shell, and three protected builtin plugin frontends for WebConsole, ControlPlaneUi and InsightUi. Their built ESMs are tracked so a fresh checkout runs without npm.

The Windows desktop shell is `src/Gocordis.Desktop` (+ platform-neutral `Gocordis.Desktop.Core`). It starts the same `PlatformApplication` in-process, exposes a tray menu (open console, restart, data/log folders, per-user autostart, desktop shortcut, exit), writes `%LOCALAPPDATA%\Gocordis\logs\desktop.log`, and uses a per-user mutex/pipe so a second double-click opens the existing console. First run creates `Gocordis.lnk` and the `HKCU\...\Run\GocordisDesktop` value. It does not add a second Runtime, Registry, page table or native UI host. Build with `dotnet build src/Gocordis.Desktop`; publish with `tools/release/publish-desktop.ps1`; acceptance checklist in `docs/guide/desktop.md`.

## Windows release package

`bash tools/release/pack-windows.sh <outDir> <label>` produces ONE Windows x64
zip: `gocordis-windows-<label>.zip`. It contains a single framework-dependent
`platform\gocordis-platform.exe` (plus `cli\Gocordis.Cli.exe`), and the
industrial product as ten ordinary `.gocordis-plugin` packages under `app\`.
No pre-baked store, no foreign-RID native assets, no PDBs and no second host
copy. `install.ps1` installs the packages into a store on the target machine;
`run.ps1` starts the same `PlatformApplication` and serves the Web Console.
`PluginStore` now persists store-relative `InstallPath` values and rebases
legacy absolute paths onto the current root, so a downloaded/copied store
keeps working (regression test: `StoreSurvivesRelocationAndRebasesLegacyAbsoluteInstallPaths`).
Host-owned `Gocordis.*` assemblies are NOT packaged as plugin-shared contracts;
`Industrial.Contracts` is the only sealed contract, so the host and plugin
packages no longer need byte-identical builds of the framework assemblies.
The release workflow (`.github/workflows/release.yml`) publishes this zip only.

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
- Composition authority converged (2026-12-05): the `GenericConsoleSurface` host switch is GONE. Builtin UI surfaces are ordinary application-manifest entries — `{"Id": "gocordis-web-console", "Kind": "builtin"}` — resolved by `PlatformApplication` against a host catalog (`BuiltinSurfaces`), never by the package store and never by a host-level boolean. The loader treats `Kind=builtin` as host-provided (skips store resolution and install; rejects LockedVersion/PackageHash/PackageId on such entries with a clear diagnostic; unknown surface ids fail startup loudly). The industrial product manifest declares ONLY the web transport, so the generic control-plane/observation/insight surfaces do not exist there — absence from the manifest is the composition, `Industrial.PackagedHost` is now a pure launch adapter with zero composition decisions, and the dead pre-registered-factory dev host `Industrial.Host` is deleted (its test harness moved to `Industrial.TestSupport`; `IndustrialBoundaryTests` pins one composition root). `e2e-packaged.sh` now asserts the served composition equals the declared one (no generic pages/modules on the product host). Full suites green: `Gocordis.sln`, `Industrial.slnx` (incl. 5 new `BuiltinSurfaceCompositionTests`), `web/console` test+build, `web/plugin-kit`, and `e2e-packaged.sh` (manifest-driven composition verified live).
- Field deployment: `Industrial.PackagedHost` has a `net10.0-windows` target with Windows service lifecycle; `industrial/deploy/` provides config template, static gate and install/uninstall scripts; see `industrial/docs/operations/field-deployment.md`. Windows 真机 SCM/ACL 已验收（2026-12-04，`e2e-windows-scm.ps1` → `artifacts/windows-scm-result.json`）：sc.exe create/start/stop/delete、AUTO_START、停止 0.3 s（SCM Start/Stop 直接转换为同一 `PlatformApplication` 生命周期）、`NT SERVICE\GocordisIndustrial` 虚拟账户 + 每服务 SID 在 icacls 显式授权（data/store/logs/source 全控、host/app 读执行）下重启并双阶段健康检查通过、卸载清理注册表服务环境。工件 `windows-scm-result.json` 产生于 `a6ab8fa9`（真机运行时的提交）；在真机 `git pull` 后重跑 `pwsh industrial/e2e-windows-scm.ps1` 即刷新绑定并翻绿该验收行（脚本已同步补 `runId`/`url` 归因字段）。随验收修复：`install-service.ps1` 在 Windows PowerShell 5.1 下 binPath 引号被改写导致 sc.exe 1639（改用 `Start-Process` 原始命令行）；`pack.sh` 此前未给 `net10.0-windows` 宿主种子 SQLite 原生资产（`e_sqlite3`），服务宿主缺库无法打开 ledger（已补第三个种子目标）。服务账户会话下的 UNC/SMB 浏览器采集仍待 CI 证据。
- Real FTP E2E (PR-04): `industrial/e2e-ftp.sh` 在本机以真实 pyftpdlib FTP 服务器 + 真实 FluentFTP 客户端走完现场 CSV 语料全链（三机三形状：表头 / 无表头 `columnMap` / 前置工单键值段）：凭证 vault → `ftp` 资源 → 真实 socket 连接测试 → FileProfile → 发布工作流 → 绑定 → FTP 下载进本地缓存 → 同一 identity→snapshot→stage→delivery→ledger 管线 → SQLite 目标；交付全部 Succeeded（行数 3/3/2）、file-check 三元组一致、目标表值校验（`reading=42`、`work_order=WO-FTP-0042`、typed 无表头列）通过；证据 `artifacts/ftp-result.json`（已刷新绑定当前提交并补 `runId`/`url` 归因字段；`e2e-ftp.sh` 已跨平台化——解释器解析 python→python3 回退、pyftpdlib 装入 OUT 内 venv（PEP 668）、cacheRoot 用 `os.path.join`，macOS 本机复跑 3/3/2 全绿，并作为 `industrial-ftp` 套件纳入两份门禁）。该验收暴露并修复 `FileConsistency.Coverage` 保留列计数下溢：FileProfile 显式声明 `record_id` 列源时 `int.MaxValue+1` 溢出为负，把已入库的身份列误报为"未入库"（现饱和为哨兵值）。SFTP 仍为未实现边界。
- Audit backlog implemented (2026-12-05, reviewed and landed as af004363): empty-production files now complete Succeeded/0 instead of failing the day (zero-byte/headerless fall to NoData); a failed delivery fails only its own target date; the business-date ledger is queryable via `industrial/business-dates-query` (binding/status filters, paging) and runs carry BindingId/MachineId; the schema pass runs once per database per process (`StoreInitializationTests`); schedule-fire rows are pruned; the Oracle sink commits one transaction per file after the verification count; `BindingParameterRules` validates catchUpDays/lateProbeDays at operator entry points; the FTP source re-checks size after the quiet period against truncated uploads. Also landed: designer toolbar wraps below 1500px (1366 shop-floor viewport e2e pins the publish action), delivery-table columns sized with localized statuses and shortened ids, dead event/file-watch trigger options removed with the effective timezone shown on schedule bindings, the generic builtin console surface split from the web transport (`GenericConsoleSurface=false` on the packaged host — the observation feed no longer polls nonexistent queries), `build-and-run.sh` replaced by a packaged-host pointer, and the fixed-scale performance baseline recorded in `artifacts/perf-baseline.json`. Remaining audit items: correction-file replace semantics (decision recorded in the convergence report), structured logging and persistent binding-failure storage, "recent anomalies" aggregate view.
- Database targets: SQLite, SQL Server, PostgreSQL, MySQL and Oracle now share the Go `file_key` backbone, typed `columnTypes` parameters, per-business file registry, row-count inspection and bounded multi-row windows (Oracle batches a 100-row MERGE; SQLite/PostgreSQL/MySQL 200 rows, SQL Server 100). Local real-server tests passed for SQL Server 2022 (6/6), PostgreSQL 16 (4/4), MySQL 8.4 (3/3) and Oracle XE 11g (3/3) on 2026-12-03; external evidence rows still need rebinding after the commit.

## Known boundaries

- WinForms/Avalonia native hosts, remote plugin marketplace, Koishi runtime features, hot-reload/debug without packing: deferred. The Windows tray shell is implemented and compiles, but its real tray/autostart/shortcut behavior still needs Windows runner evidence; macOS cannot execute it.
- Process/WASM have different boundaries and are not interchangeable “sandboxes”; only `endpoint` value kind is implemented cross-backend.
- Observation replay can terminate with `SequenceTooOldException`; identity is process-local except for catalog-backed cross-backend keys.
- The theorem matrices are executable scenario evidence, not mathematical proofs; C38 remains the single accepted paper difference.
- Industrial UI still has deferred items listed in `docs/ui-interaction-audit.md`; do not treat them as implemented. All Go sink targets are implemented (Oracle via Oracle.ManagedDataAccess with quoted-uppercase identifiers and hash-shortened index names for the 30-character identifier cap); the remaining sink gap is none — external CI evidence rows still need their first run.
- `seedResource=true` remains a dev/test fixture that writes a default resource during capability activation; production config must leave it false/unset. It is not used by the packaged product path or field deployment, but it is still a configuration-contract deviation rather than a Cordis product capability.

## Current gate

`windows-dotnet` on candidate `6f36e0ce` (run `47652252229`): **all jobs passed** in **302 s** wall time — `frontend` 89 s, `windows-tests` 222 s, `industrial-aux` 150 s, integration shards 301/261/210/215 s. The workflow is four parallel integration shards (deterministic hash of the test name, with measured heavy tests rotated one per runner) plus unit/contract/E2E and platform jobs; NuGet/npm caches and Defender exclusions are applied. The same SHA passed `database-evidence` (SQL Server, PostgreSQL, MySQL, Oracle, multi-target partial-failure recovery), `windows-unc` and `windows-unc-browser`; their evidence JSON files are bound to `6f36e0ce` and committed verbatim. Local container evidence from 2026-12-03 remains on record: SQL Server 2022 **6/6**, PostgreSQL 16 **4/4**, MySQL 8.4 **3/3**, Oracle XE 11g **3/3**. Workflows re-emit their own evidence JSON from `context.sha` on every dispatch — trigger, download, commit verbatim; never hand-edit SHAs.
