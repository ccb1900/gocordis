#!/usr/bin/env bash
# Run the Go baseline once against a real SQL dialect with the production
# format manifest and the checked-in sample logs. The C# replay test then
# proves the same identity/file_key is adopted instead of duplicating rows.
set -euo pipefail
DIALECT="${1:?sqlserver or postgresql}"
DSN="${2:?database connection string}"
GO_DIR="${3:?Go baseline checkout}"
OUT="${4:?output directory}"
mkdir -p "$OUT/state" "$OUT/backup"
# Sample logs are tracked as fixtures in this repository; the Go baseline
# checkout does not carry its local res/laser directory.
LASER="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)/tests/fixtures/laser"

python3 - "$GO_DIR/configs/laser_prod_mssql.toml" "$OUT/config.toml" "$DIALECT" "$DSN" "$LASER" "$OUT" <<'PY'
import sys
src, dst, dialect, dsn, laser, out = sys.argv[1:]
out_lines = []
for line in open(src, encoding='utf-8'):
    if line.startswith('state_dir = '):
        line = f'state_dir = "{out}/state"\n'
    elif line.startswith('date_policy = '):
        line = 'date_policy = "specific"\nspecific_date = "2026-09-01"\n'
    elif line.startswith('catchup_days = '):
        line = 'catchup_days = 1\n'
    elif line.startswith('backup_dir = '):
        line = f'backup_dir = "{out}/backup"\n'
    elif line.startswith('driver = "sqlserver"'):
        line = f'driver = "{dialect}"\n'
    elif line.startswith('dsn = "sqlserver://'):
        line = f'dsn = "{dsn}"\n'
    elif line.startswith('path = "\\\\'):
        line = f'path = "{laser}/YYYYMM"\n'
    out_lines.append(line)
open(dst, 'w', encoding='utf-8').writelines(out_lines)
PY

# Concurrent sources can race CREATE TABLE on a fresh server; a bounded retry
# keeps this a real collection pass rather than masking write failures.
for attempt in 1 2 3 4; do
  if (cd "$GO_DIR" && go run ./cmd/csv-collector -config "$OUT/config.toml" -once \
        > "$OUT/run.log" 2>&1); then
    echo "go collection passed on $DIALECT (attempt $attempt)"
    tail -20 "$OUT/run.log"
    exit 0
  fi
  sleep 3
done
tail -30 "$OUT/run.log" >&2
exit 1
