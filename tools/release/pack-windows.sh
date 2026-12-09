#!/usr/bin/env bash
# Produce ONE Windows x64 release zip: generic platform host + CLI and the
# industrial product as installable .gocordis-plugin packages. No pre-baked
# store, no foreign-runtime native assets, no PDBs, no second host copy.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
LABEL="${2:-${GOCORDIS_RELEASE_LABEL:-dev}}"
OUT="${1:-$ROOT/artifacts/gocordis-windows-${LABEL}}"
CONFIG="${GOCORDIS_BUILD_CONFIG:-Release}"
RUNTIME="${GOCORDIS_RUNTIME:-win-x64}"
STAGE="$OUT/stage"

mkdir -p "$OUT"
rm -rf "$OUT/platform" "$OUT/cli" "$OUT/desktop" "$OUT/app" "$OUT/store" "$STAGE"

# Framework-dependent Windows host: one apphost exe, one runtime folder.
dotnet publish "$ROOT/src/Gocordis.Platform/Gocordis.Platform.csproj" \
  -c "$CONFIG" -r "$RUNTIME" --self-contained false --nologo -v q -o "$OUT/platform"
dotnet publish "$ROOT/tools/Gocordis.Cli/Gocordis.Cli.csproj" \
  -c "$CONFIG" -r "$RUNTIME" --self-contained false --nologo -v q -o "$OUT/cli"

# Desktop tray shell: framework-dependent, NOT single-file. PublishSingleFile
# propagates to the referenced Platform project and makes MSBuild treat it as
# self-contained (NETSDK1151). A plain folder keeps one shared runtime and the
# exe is only a small apphost.
dotnet publish "$ROOT/src/Gocordis.Desktop/Gocordis.Desktop.csproj" \
  -c "$CONFIG" -r "$RUNTIME" --self-contained false \
  -p:DebugType=None -p:DebugSymbols=false \
  --nologo -v q -o "$OUT/desktop"

# A portable publish copies native assets for every RID. Keep only the one
# runtime this package targets, and drop debug symbols from the release.
for host in platform cli; do
  if [ -d "$OUT/$host/runtimes" ]; then
    find "$OUT/$host/runtimes" -mindepth 1 -maxdepth 1 -type d \
      ! -name "$RUNTIME" -exec rm -rf {} +
  fi
done
find "$OUT" -type f -name '*.pdb' -delete

# SQLite native assets are host-process assets. Seed the Windows one so the
# collectible plugin ALC can open the ledger/target databases.
NATIVE_SRC=""
for candidate in \
  "$ROOT/industrial/src/Industrial.Persistence/bin/Debug/net10.0/runtimes/$RUNTIME/native" \
  "$ROOT/industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/runtimes/$RUNTIME/native" \
  "$ROOT/industrial/src/Industrial.Host/bin/Debug/net10.0/runtimes/$RUNTIME/native"; do
  if [ -f "$candidate/e_sqlite3.dll" ]; then
    NATIVE_SRC="$candidate"
    break
  fi
done
if [ -z "$NATIVE_SRC" ]; then
  # The persistence project may not carry native assets in a given build.
  # The NuGet global cache always has the RID-specific file.
  nuget_root="${NUGET_PACKAGES:-$HOME/.nuget/packages}"
  native_file="$(find "$nuget_root/sqlitepclraw.lib.e_sqlite3" \
    -type f -path "*/$RUNTIME/native/e_sqlite3.dll" -print -quit 2>/dev/null || true)"
  [ -n "$native_file" ] && NATIVE_SRC="$(dirname "$native_file")"
fi
if [ -z "$NATIVE_SRC" ] || [ ! -f "$NATIVE_SRC/e_sqlite3.dll" ]; then
  echo "ERROR: e_sqlite3.dll ($RUNTIME) not found; industrial.elsa would fail to activate" >&2
  exit 1
fi
# DllImport("e_sqlite3") from a collectible plugin ALC resolves against the
# host's app base directory, not the RID subfolder: keep a copy beside the
# apphost as well. RID-specific deps.json no longer carries a runtime target
# that would find it under runtimes/<rid>/native.
mkdir -p "$OUT/platform/runtimes/$RUNTIME/native"
cp "$NATIVE_SRC/e_sqlite3.dll" "$OUT/platform/e_sqlite3.dll"
cp "$NATIVE_SRC/e_sqlite3.dll" "$OUT/platform/runtimes/$RUNTIME/native/e_sqlite3.dll"
# The tray shell is a self-contained single-file exe with its own app base
# directory. DllImport resolves from there, so it needs the native asset too.
if [ -d "$OUT/desktop" ]; then
  cp "$NATIVE_SRC/e_sqlite3.dll" "$OUT/desktop/e_sqlite3.dll"
fi

# Industrial plugins are ordinary packages only. The desktop shell installs
# them into <root>\store on first run via the shipped CLI, so the zip does not
# carry the same 130 MB of payload a second time.
bash "$ROOT/industrial/pack.sh" "$STAGE" --no-store
python3 "$ROOT/tools/release/build-registry-index.py" \
  "$STAGE/packages" "$STAGE/packages/index.json"

mkdir -p "$OUT/app"
cp "$STAGE"/packages/*.gocordis-plugin "$OUT/app/"
cp "$STAGE/packages/index.json" "$OUT/app/index.json"
cp "$STAGE/gocordis.app.json" "$OUT/app/gocordis.app.json"
# Dependency order is decided by pack.sh; the desktop bootstrap follows it.
cat > "$OUT/app/install-order.json" <<'JSON'
[
  "industrial.resource",
  "industrial.credential",
  "industrial.machine",
  "industrial.workflow",
  "industrial.execution",
  "industrial.collection",
  "industrial.nodes",
  "industrial.elsa",
  "industrial.reader.json",
  "industrial.ui"
]
JSON
# The desktop exe searches for the manifest beside itself first; keep a copy
# there so a plain double-click resolves the shipped composition.
cp "$STAGE/gocordis.app.json" "$OUT/desktop/gocordis.app.json"

# Product environment travels with the composition. DesktopOptions reads this
# file beside the manifest; a raw exe double-click therefore gets the same
# environment as an explicit CLI launch, with no PowerShell launcher.
cat > "$OUT/gocordis.env.json" <<'JSON'
{
  "GOCORDIS_INDUSTRIAL_ROOT": "./data",
  "GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY": "true"
}
JSON
cp "$ROOT/tools/release/windows/README.md" "$OUT/"

# The staging tree duplicates every payload a second time; only the finished
# packages belong in the release.
rm -rf "$STAGE"

cd "$OUT/.."
ZIP="gocordis-windows-${LABEL}.zip"
rm -f "$ZIP"
# Git Bash on hosted Windows runners has no `zip`; python's zipfile is always
# available in release CI (and keeps paths relative to the archive root).
python3 - "$OUT" "$ZIP" <<'PY'
import os, sys, zipfile
root, archive = sys.argv[1], sys.argv[2]
base = os.path.basename(root.rstrip('/\\'))
with zipfile.ZipFile(archive, 'w', zipfile.ZIP_DEFLATED) as zf:
    for directory, _, files in os.walk(root):
        for name in files:
            full = os.path.join(directory, name)
            zf.write(full, os.path.join(base, os.path.relpath(full, root)))
PY
echo "==> $(cd .. && pwd)/$ZIP"
