# Industrial Collection Platform (new, additive)

This tree implements the industrial data-collection product from `docs/collector.md`
**without modifying any existing Cordis file**. It adds its own solution that
references the existing Cordis projects as infrastructure.

One composition, thin launch adapters. WHAT the product is lives entirely in
the manifest (`pack.sh` writes `gocordis.app.json`) and real `.gocordis-plugin`
packages — including the builtin web transport entry (`gocordis-web-console`,
`Kind=builtin`). The generic console surfaces are simply NOT DECLARED by this
product, so they do not exist; no host switch forbids them. HOW it starts is
the only thing the hosts decide:
- `bash industrial/pack.sh <out> --run` — product path: real `.gocordis-plugin` packages, shared contract sealing, generic `PlatformApplication` via the CLI, no raw factories.
- `industrial/src/Industrial.PackagedHost` — pure launch adapter (foreground or Windows Service) over the same manifest; zero composition decisions.

```bash
dotnet build industrial/Industrial.slnx --nologo -m:1
dotnet test  industrial/Industrial.slnx --no-build --nologo -m:1
bash industrial/pack.sh /tmp/gocordis-industrial-packages
dotnet industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/Industrial.PackagedHost.dll \
  /tmp/gocordis-industrial-packages/gocordis.app.json /tmp/gocordis-industrial-packages/store http://127.0.0.1:8191
```

Default UI pages are contributed by `industrial.ui` (a Cordis plugin), not
hardcoded into the UI host. Disabling the plugin withdraws pages, queries and the
run command through the owning Fiber's effect stack.

## Layers

- `src/Industrial.Contracts` — public contracts and `Key<T>` vocabulary only.
- `src/Industrial.Persistence` — EF Core / SQLite business store, separate from Cordis runtime state.
- `src/Industrial.Core` — resource, credential, workflow, ledger, file identity, CSV, idempotent sinks.
- `src/Industrial.Plugins` — Cordis provider components and UI contributions.
- `src/Industrial.Elsa` — Elsa 3 PoC adapter (activity contributed by a plugin, Definition → Elsa publish).
- `tests/Industrial.TestSupport` — in-process factory/declaration harness shared by the industrial test projects; never a composition root.

See `docs/architecture/current-state.md` and `docs/architecture/gap-analysis.md`. For field installation and operations, see `docs/operations/field-deployment.md`.

Execution/maintenance leases are renewed for the entire workflow, recovery and retry lifetime.
