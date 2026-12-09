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
rm -rf "$OUT/platform" "$OUT/cli" "$OUT/desktop" "$OUT/app" "$STAGE"

# Framework-dependent Windows host: one apphost exe, one runtime folder.
dotnet publish "$ROOT/src/Gocordis.Platform/Gocordis.Platform.csproj" \
  -c "$CONFIG" -r "$RUNTIME" --self-contained false --nologo -v q -o "$OUT/platform"
dotnet publish "$ROOT/tools/Gocordis.Cli/Gocordis.Cli.csproj" \
  -c "$CONFIG" -r "$RUNTIME" --self-contained false --nologo -v q -o "$OUT/cli"

# Desktop tray shell: self-contained single file so a double-click needs no
# SDK/runtime and can own the per-user shortcut + autostart on first run.
dotnet publish "$ROOT/src/Gocordis.Desktop/Gocordis.Desktop.csproj" \
  -c "$CONFIG" -r "$RUNTIME" --self-contained true \
  -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true \
  -p:EnableCompressionInSingleFile=true -p:DebugType=None -p:DebugSymbols=false \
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

# Industrial plugins stay ordinary packages: `install.ps1` installs them into
# a store on the TARGET machine, so no CI path is ever persisted.
bash "$ROOT/industrial/pack.sh" "$STAGE" --no-store
python3 "$ROOT/tools/release/build-registry-index.py" \
  "$STAGE/packages" "$STAGE/packages/index.json"

mkdir -p "$OUT/app"
cp "$STAGE"/packages/*.gocordis-plugin "$OUT/app/"
cp "$STAGE/packages/index.json" "$OUT/app/index.json"
cp "$STAGE/gocordis.app.json" "$OUT/app/gocordis.app.json"
# The desktop exe searches for the manifest beside itself first; keep a copy
# there so a plain double-click resolves the shipped composition.
cp "$STAGE/gocordis.app.json" "$OUT/desktop/gocordis.app.json"
cp "$ROOT/tools/release/windows/install.ps1" \
   "$ROOT/tools/release/windows/run.ps1" \
   "$ROOT/tools/release/windows/README.md" "$OUT/"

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
