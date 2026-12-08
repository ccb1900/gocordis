#!/usr/bin/env bash
# Build real .gocordis-plugin packages for the industrial product. These are
# installed into the generic Gocordis.Platform store; no industrial-specific
# host or pre-registered raw factory is involved.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
OUT="${1:-/tmp/gocordis-industrial-packages}"
STORE="$OUT/store"
MANIFEST="$OUT/gocordis.app.json"

# --no-store produces ONLY installable packages + the manifest, for releases.
# The store is created on the target machine by `plugin install` instead of
# being shipped with build-machine absolute paths.
NO_STORE=0
for arg in "$@"; do
  case "$arg" in
    --no-store) NO_STORE=1 ;;
  esac
done
if [ "$NO_STORE" = 1 ]; then
  set --
fi

mkdir -p "$OUT/packages"
if [ "$NO_STORE" != 1 ]; then
  mkdir -p "$STORE"
fi

# The gate pre-builds the solution and CLI and skips these steps via the
# signal, so a lane never races another msbuild over the same obj trees.
if [ "${GOCORDIS_SKIP_DOTNET_BUILD:-0}" != "1" ]; then
  DOTNET_CLI_USE_MSBUILD_SERVER=0 dotnet build "$ROOT/industrial/Industrial.slnx" --nologo -m:1 --disable-build-servers >/dev/null
  DOTNET_CLI_USE_MSBUILD_SERVER=0 dotnet restore "$ROOT/tools/Gocordis.Cli/Gocordis.Cli.csproj" --nologo -v q --disable-build-servers
  DOTNET_CLI_USE_MSBUILD_SERVER=0 dotnet build "$ROOT/tools/Gocordis.Cli/Gocordis.Cli.csproj" --no-restore --nologo -v q --disable-build-servers
fi
CLI=(dotnet "$ROOT/tools/Gocordis.Cli/bin/Debug/net10.0/Gocordis.Cli.dll")

# Native SQLite assets are host process assets (not package payloads). Seed
# them into the GENERIC platform output so packaged plugins can open the ledger,
# and into both packaged-host TFMs: the Windows service runs the
# net10.0-windows host, which has no other source for e_sqlite3. Industrial
# Persistence declares the SQLitePCLRaw native package, so its closure in the
# integration-tests build is the source of truth for those assets.
NATIVE_SRC="$ROOT/industrial/tests/Industrial.Integration.Tests/bin/Debug/net10.0/runtimes"
PLATFORM_BIN="$ROOT/src/Gocordis.Platform/bin/Debug/net10.0"
PACKAGED_HOST_BIN="$ROOT/industrial/src/Industrial.PackagedHost/bin/Debug/net10.0"
PACKAGED_HOST_WINDOWS_BIN="$ROOT/industrial/src/Industrial.PackagedHost/bin/Debug/net10.0-windows"
if [[ -d "$NATIVE_SRC" ]]; then
  for target in "$PLATFORM_BIN" "$PACKAGED_HOST_BIN" "$PACKAGED_HOST_WINDOWS_BIN"; do
    mkdir -p "$target/runtimes"
    while IFS= read -r -d '' asset; do
      rel="${asset#"$NATIVE_SRC"/}"
      mkdir -p "$target/runtimes/$(dirname "$rel")"
      cp "$asset" "$target/runtimes/$rel"
    done < <(find "$NATIVE_SRC" -name '*e_sqlite3*' -print0)
  done
fi

pack() {
  local id="$1" assembly="$2" type="$3"
  shift 3
  local stage="$OUT/packages/$id"
  rm -rf "$stage" && mkdir -p "$stage"
  # The tests output contains the complete dependency closure (EF Core,
  # CsvHelper, SqlClient, Elsa...). Package it so a collectible ALC can resolve
  # every dependency without relying on the host's default context. Exclude:
  #  - host-owned Gocordis.* assemblies: they already live in the platform's
  #    Default ALC. A plugin-private copy would fork Key<T>/Component identity
  #    or fail sealing against the host's byte image.
  #  - test runners and design-time-only tooling: they are not plugin payload.
  find "$ROOT/industrial/tests/Industrial.Integration.Tests/bin/Debug/net10.0" \
    -maxdepth 1 -type f -name '*.dll' \
    ! -name 'Gocordis.*' ! -name 'gocordis-platform.dll' \
    ! -name 'xunit.*' ! -name 'testhost.dll' \
    ! -name 'Microsoft.TestPlatform.*' ! -name 'Microsoft.VisualStudio.TestPlatform.*' \
    ! -name 'Microsoft.VisualStudio.CodeCoverage.Shim.dll' \
    ! -name 'Industrial.*Tests.dll' ! -name 'Industrial.TestSupport.dll' \
    ! -name 'Industrial.Host.dll' \
    ! -name 'Microsoft.CodeAnalysis.*' ! -name 'Microsoft.EntityFrameworkCore.Design.dll' \
    ! -name 'Microsoft.Build.*' \
    -exec cp {} "$stage/" \;
  # The browser bundle belongs to the PLUGIN PACKAGE, not to a host directory.
  # UiPackageBinder reads gocordis-ui.json and gives the module a real Source,
  # so a generic Platform host serves it without any pre-registered factory.
  if [[ "$id" == "industrial.ui" ]]; then
    mkdir -p "$stage/ui/industrial-designer"
    # Copy individual files: cp -r <dir>/. is unreliable on Git Bash/Windows
    # and used to produce a package missing its declared client module.
    find "$ROOT/industrial/web/dist" -maxdepth 1 -type f \
      -exec cp {} "$stage/ui/industrial-designer/" \;
    if [[ ! -f "$stage/ui/industrial-designer/module.js" ]]; then
      echo "industrial.ui package is missing module.js" >&2
      exit 1
    fi
    # A clean checkout must package a resolvable bundle. E2E scripts rebuild
    # the frontend first, so they cannot catch missing hashed chunks.
    while IFS= read -r ref; do
      if [[ ! -f "$stage/ui/industrial-designer/$ref" ]]; then
        echo "industrial.ui package references missing bundle file: $ref" >&2
        exit 1
      fi
    done < <(grep -rhoE 'from[[:space:]]+"\./[A-Za-z0-9._-]+\.js"|import\("\./[A-Za-z0-9._-]+\.js"\)' \
      "$stage/ui/industrial-designer" | \
      sed -E 's/.*"\.\/([A-Za-z0-9._-]+\.js)".*/\1/' | sort -u)
    cat > "$stage/gocordis-ui.json" <<'JSON'
{
  "resources": [
    {
      "kind": "client-module",
      "id": "industrial-designer",
      "path": "ui/industrial-designer/module.js"
    }
  ]
}
JSON
  fi
  local package="$OUT/packages/$id-1.0.0.gocordis-plugin"
  "${CLI[@]}" plugin pack "$stage" "$package" \
    --id "$id" --version 1.0.0 --type "$id" --host-range '[1.0,)' \
    --backend managed --entry-assembly "$assembly" --entry-type "$type" \
    --shared-assembly Industrial.Contracts "$@"
  if [ "$NO_STORE" != 1 ]; then
    "${CLI[@]}" plugin install "$package" --store "$STORE" --host-version 1.0.0
  fi
}

pack industrial.resource Industrial.Plugins.dll Industrial.Plugins.IndustrialResourceComponent \
  --provides industrial.capabilities.resource
pack industrial.credential Industrial.Plugins.dll Industrial.Plugins.IndustrialCredentialComponent \
  --provides industrial.capabilities.credential
pack industrial.machine Industrial.Plugins.dll Industrial.Plugins.IndustrialMachineComponent \
  --provides industrial.capabilities.machine
pack industrial.workflow Industrial.Plugins.dll Industrial.Plugins.IndustrialWorkflowComponent \
  --provides industrial.capabilities.workflow \
  --dependency "industrial.resource@[1.0,2.0)" --dependency "industrial.credential@[1.0,2.0)"
pack industrial.execution Industrial.Plugins.dll Industrial.Plugins.IndustrialExecutionComponent \
  --provides industrial.capabilities.execution
pack industrial.collection Industrial.Plugins.dll Industrial.Plugins.IndustrialCollectionComponent \
  --provides industrial.capabilities.collection \
  --dependency "industrial.resource@[1.0,2.0)" --dependency "industrial.execution@[1.0,2.0)"
pack industrial.nodes Industrial.Plugins.dll Industrial.Plugins.IndustrialNodesComponent \
  --provides industrial.nodes --dependency "industrial.workflow@[1.0,2.0)"
pack industrial.elsa Industrial.Elsa.dll Industrial.Elsa.IndustrialElsaComponent \
  --provides industrial.elsa.activities \
  --dependency "industrial.workflow@[1.0,2.0)" --dependency "industrial.nodes@[1.0,2.0)" \
  --dependency "industrial.collection@[1.0,2.0)"
pack industrial.reader.json Industrial.Plugins.dll Industrial.Plugins.IndustrialJsonReaderComponent \
  --provides industrial.reader.json \
  --dependency "industrial.elsa@[1.0,2.0)" --dependency "industrial.collection@[1.0,2.0)"
# The browser module is NOT a second plugin identity: industrial.ui contributes
# the page, its data and its client module together (Koishi plugin shape).
pack industrial.ui Industrial.Plugins.dll Industrial.Plugins.IndustrialUiComponent \
  --provides industrial.ui \
  --dependency "industrial.resource@[1.0,2.0)" --dependency "industrial.machine@[1.0,2.0)" \
  --dependency "industrial.workflow@[1.0,2.0)" \
  --dependency "industrial.execution@[1.0,2.0)" --dependency "industrial.collection@[1.0,2.0)" \
  --dependency "industrial.elsa@[1.0,2.0)"

python3 - "$MANIFEST" <<'PY'
import json, sys
manifest = {
    "Id": "industrial-app", "Version": "1.0.0", "HostVersion": "1.0.0",
    "Plugins": [
        # The composition statement itself: this application uses the builtin
        # web transport (the /console HTTP surface) and its own industrial UI
        # package. The GENERIC console surfaces — control-plane page,
        # observation feed, insight canvas — are not part of this product, so
        # they are absent from the manifest. No host switch forbids them;
        # nothing unlisted exists. Kind=builtin entries are provided by the
        # host itself; the package store never resolves them.
        {"Id": "gocordis-web-console", "VersionRange": "[1.0,)", "Enabled": True, "Kind": "builtin"},
        {"Id": "industrial.resource", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.machine", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.credential", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.workflow", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.execution", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.collection", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.nodes", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.elsa", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.reader.json", "VersionRange": "[1.0,2.0)", "Enabled": True},
        {"Id": "industrial.ui", "VersionRange": "[1.0,2.0)", "Enabled": True},
    ],
}
with open(sys.argv[1], "w", encoding="utf-8") as handle:
    json.dump(manifest, handle, indent=2, ensure_ascii=False)
PY

echo "==> packaged industrial app ready: $MANIFEST"
if [[ "${2:-}" == "--run" ]]; then
  export GOCORDIS_INDUSTRIAL_ROOT="$OUT/runtime"
  export GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY=true
  export GOCORDIS_INDUSTRIAL_WORKFLOW="${GOCORDIS_INDUSTRIAL_WORKFLOW:-daily-collection}"
  export GOCORDIS_INDUSTRIAL_RESOURCE="${GOCORDIS_INDUSTRIAL_RESOURCE:-source-1}"
  export GOCORDIS_INDUSTRIAL_SEED_RESOURCE=true
  export GOCORDIS_INDUSTRIAL_SOURCE_ROOT="$OUT/source"
  mkdir -p "$OUT/source"
  exec "${CLI[@]}" app run "$MANIFEST" --store "$STORE" \
    --address "${GOCORDIS_INDUSTRIAL_ADDR:-http://127.0.0.1:0}"
fi
