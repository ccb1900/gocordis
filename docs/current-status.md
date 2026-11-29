# Current Status — Gocordis .NET

This is the **only** place for current branch, entry commands, verified counts and known gaps. `README.md` is the front door. Everything under `docs/migration/` is archive except `existence-audit.md` and `completeness-ledger.md`; never read old SHAs or counts from the archive as current state.

- **Branch**: `dotnet` (tracks `origin/dotnet`).
- **Code / evidence**: latest product code commit `dd341a614a78c28c2aeb417b3bce13ad48ff16f0`; the local full report runs at that commit. Real SQL Server, MySQL, Windows UNC, browser UNC and multi-target recovery evidence remains bound to `f1bd44f8154fd2605fd758c7f9243040413e9b8a` and has not been re-run for later code commits; those strict acceptance rows stay non-passed until new external evidence is produced.
- **Rules / manuals**: `AGENTS.md`, `docs/guide/csharp-developer-manual.md`, `docs/guide/user-manual.md`.

## Product entry

```bash
dotnet run --project src/Gocordis.Platform -- \
  --manifest <gocordis.app.json> --store <plugins-dir> [--address http://127.0.0.1:8170] [--host web] \
  [--allow-remote] [--allowed-host <host>] [--trust development|trusted-only] [--public-key <pem>] [--validate-only]
```

Web is the only runnable host; WinForms/Avalonia are render-plan profiles. Console is split into `web/console-runtime` (library), a thin `web/console` shell, and three protected builtin plugin frontends for WebConsole, ControlPlaneUi and InsightUi. Their built ESMs are tracked so a fresh checkout runs without npm.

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
bash tools/release/test-report.sh artifacts/test-report
```

`artifacts/test-report/report.json` / `report.md` are the single executable fact source. Go baseline drift check (`docs/migration/verify-baseline.sh`) is archive comparison only. Test-owned temp directories and Playwright diagnostics are reaped after `test-report.sh` / `fast-check.sh`; set `GOCORDIS_KEEP_TEST_ARTIFACTS=1` to retain them for manual debugging.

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

- Product objects: `Workflow`, `FileProfile`, `CollectionBinding`, Ledger, StageOutputStore. `CollectionBinding` is the relation entity for machine × file profile × workflow version; it carries its own resources, trigger and parameters.
- Explicit machine-profile combinations are first-class (`preview-combinations` / `create-combinations`) with row/column batch selection, itemized source-aware preview and create confirmation; Cartesian bulk generation, exclusions and CSV import remain compatibility paths.
- Source resolution uses one local/UNC/FTP contract: `Resource.MachineId` first, `sourceResourcePattern` fallback. Execution/file lists push page windows into ledger SQL; projections carry exact `runId`/`collectionId`/`collectionFileId` for diagnosis.
- Manual and scheduled binding runs share one enabled boundary for machine and file profile. File profiles keep immutable version history; a binding can follow the shared current version or pin an exact version, and each run snapshot preserves the resolved definition. Deleting a profile clears its history so a reused id cannot inherit stale definitions.
- Sources: local, UNC/SMB with a workflow-scoped session, FTP/FTPS, and `file` trigger for single-file polling. SFTP is not implemented.
- Formats: header/no-header, CSV-shaped `.log`/`.txt` via the shared reader broker and `reader.csv`, content metadata rules, trial parsing from pasted samples; real `.log` chain reaches the persisted target.
- Business date: local yesterday; automatic bounded catch-up, manual chunked history; `Maintenance` is terminal, `NoData` is re-probed inside a binding-configurable `lateProbeDays` window (default 30) and the ledger now closes the reprobe loop; `reopen-date` never overwrites `Succeeded`; binding UI can mark maintenance and reopen dates.
- Reliability: content-addressed immutable snapshots, streamed Stage integrity, target-level claim/lease/retry, strict LIFO effect unwind, failure-node diagnosis. Delivery failures now mark their sink/archive node as Failed so the designer's red edge and locate action stay meaningful.
- Designer UX: “适应画布/居中” live in one view menu; the global “已对齐 …” toast is removed; snapline and grid snapping remain.
- Field deployment: `Industrial.PackagedHost` has a `net10.0-windows` target with Windows service lifecycle; `industrial/deploy/` provides config template, static gate and install/uninstall scripts; see `industrial/docs/operations/field-deployment.md`. SCM execution itself still needs Windows runner evidence.

## Known boundaries

- WinForms/Avalonia native hosts, remote plugin marketplace, Koishi runtime features, hot-reload/debug without packing: deferred.
- Process/WASM have different boundaries and are not interchangeable “sandboxes”; only `endpoint` value kind is implemented cross-backend.
- Observation replay can terminate with `SequenceTooOldException`; identity is process-local except for catalog-backed cross-backend keys.
- The theorem matrices are executable scenario evidence, not mathematical proofs; C38 remains the single accepted paper difference.
- Industrial UI still has deferred items listed in `docs/ui-interaction-audit.md`; do not treat them as implemented.
- `seedResource=true` remains a dev/test fixture that writes a default resource during capability activation; production config must leave it false/unset. It is not used by the packaged product path or field deployment, but it is still a configuration-contract deviation rather than a Cordis product capability.

## Current gate

`bash tools/release/test-report.sh artifacts/test-report` at `dd341a61`: **1136 passed / 7 skipped / 0 failed suites / 0 not-executed suites**. All local suites are green. External evidence is still bound to `f1bd44f8`; SQL Server/MySQL/Windows UNC/browser UNC/multi-target acceptance rows therefore remain non-passed at the new commit. They must be re-run and rebound before claiming the strict full gate is green; do not rewrite their SHAs by hand.

## Doc layers

0. **Product baseline**: `docs/product-requirements.md` and `docs/ui-interaction-audit.md`.
1. **Engineering spec**: `AGENTS.md`, `docs/guide/csharp-developer-manual.md`.
2. **Current status**: this file and `README.md`.
3. **Paper chapter matrix**: `docs/paper/chapter-coverage-matrix.md`; C01–C40 remain the separate semantic/test ledger.
4. **Current classification**: `docs/migration/existence-audit.md`, `docs/migration/completeness-ledger.md`.
5. **Archive**: the rest of `docs/migration/` and historical top-level Go-era specs/reviews listed in `docs/README.md`.
