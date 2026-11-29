#!/usr/bin/env bash
# Reap test-created temporary directories and Playwright diagnostics.
# Evidence under artifacts/, source trees and package caches are never touched.
set -euo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
MODE=stale
case "${1:-}" in
  --all) MODE=all ;;
  --after-test) MODE=after-test ;;
  ""|--stale) MODE=stale ;;
  *) echo "usage: $0 [--stale|--after-test|--all]" >&2; exit 2 ;;
esac

if [[ "${GOCORDIS_KEEP_TEST_ARTIFACTS:-0}" =~ ^(1|true|TRUE|yes|YES)$ ]]; then
  echo "cleanup skipped: GOCORDIS_KEEP_TEST_ARTIFACTS is set"
  exit 0
fi

removed=0
reclaimed_bytes=0
remove_dirs() {
  local label="$1"; shift
  local count=0
  local find_args=("$@")
  if [ "$MODE" = stale ]; then find_args+=(-mmin +1440); fi
  while IFS= read -r -d '' path; do
    [ -L "$path" ] && continue
    local bytes
    bytes=$(du -sk "$path" 2>/dev/null | cut -f1 | tr -d '[:space:]')
    reclaimed_bytes=$((reclaimed_bytes + ${bytes:-0}))
    rm -rf -- "$path"
    count=$((count + 1))
  done < <(find "${find_args[@]}" -type d -print0 2>/dev/null || true)
  if [ "$count" -gt 0 ]; then
    echo "$label: removed $count"
    removed=$((removed + count))
  fi
}

# On macOS TMPDIR and /tmp are different paths to the same folder; dedupe by
# resolved path so a directory is never counted twice.
declare -a TMP_ROOTS=()
for candidate in "${TMPDIR:-/tmp}" /tmp /private/tmp; do
  [ -d "$candidate" ] || continue
  resolved="$(cd "$candidate" && pwd -P)"
  already=0
  for existing in "${TMP_ROOTS[@]:-}"; do
    if [ "$existing" = "$resolved" ]; then already=1; break; fi
  done
  [ "$already" -eq 0 ] && TMP_ROOTS+=("$resolved")
done

for tmp in "${TMP_ROOTS[@]}"; do
  # Known test-owned prefixes only; unrelated temp folders are left alone.
  remove_dirs "test temp directories ($tmp)" "$tmp" -mindepth 1 -maxdepth 1 \
    \( -name 'industrial-*' -o -name 'gocordis-*' \)
done

# Playwright failure screenshots/traces are diagnostics. Stale mode leaves them
# for the current day; after-test/all modes remove them after the run.
RESULTS="$ROOT/industrial/web/test-results"
if [ "$MODE" != stale ] && [ -d "$RESULTS" ]; then
  remove_dirs "playwright test-results" "$RESULTS" -mindepth 1 -maxdepth 1
fi

echo "cleanup complete: $removed item(s), ~$((reclaimed_bytes / 1024)) MiB (mode=$MODE)"
