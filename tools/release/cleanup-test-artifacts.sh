#!/usr/bin/env bash
# Remove test-created temporary directories and Playwright diagnostics.
# Evidence under artifacts/ and package caches (npm/NuGet) are never touched.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
TMP="${TMPDIR:-/tmp}"
ALL=0
case "${1:-}" in
  --all) ALL=1 ;;
  ""|--stale) ;;
  *) echo "usage: $0 [--all|--stale]" >&2; exit 2 ;;
esac

removed=0
remove_dirs() {
  local label="$1"; shift
  local count=0
  local find_args=("$@")
  if [ "$ALL" -eq 0 ]; then find_args+=(-mmin +1440); fi
  while IFS= read -r -d '' path; do
    rm -rf -- "$path"
    count=$((count + 1))
  done < <(find "${find_args[@]}" -type d -print0 2>/dev/null || true)
  if [ "$count" -gt 0 ]; then
    echo "$label: removed $count"
    removed=$((removed + count))
  fi
}

# Known test-owned temp prefixes. A failed/killed test process can bypass its
# own finally/Dispose; this reaper only removes stale entries by default.
remove_dirs "test temp directories" "$TMP" -mindepth 1 -maxdepth 1 \
  \( -name 'industrial-*' -o -name 'gocordis-*' \)

# Playwright failure screenshots/traces are retained diagnostics. Only --all
# removes them; the automatic stale sweep never touches them.
RESULTS="$ROOT/industrial/web/test-results"
if [ "$ALL" -eq 1 ] && [ -d "$RESULTS" ]; then
  count=0
  find_args=("$RESULTS" -mindepth 1 -maxdepth 1)
  if [ "$ALL" -eq 0 ]; then find_args+=(-mmin +1440); fi
  while IFS= read -r -d '' path; do
    rm -rf -- "$path"
    count=$((count + 1))
  done < <(find "${find_args[@]}" -print0 2>/dev/null || true)
  if [ "$count" -gt 0 ]; then
    echo "playwright test-results: removed $count"
    removed=$((removed + count))
  fi
fi

if [ "$ALL" -eq 1 ]; then mode=all; else mode=stale; fi
echo "cleanup complete: $removed item(s) removed (mode=$mode)"
