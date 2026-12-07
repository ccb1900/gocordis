#!/usr/bin/env bash
# Equivalent-environment P0-10 evidence: Go baseline writes the shared
# file_key skeleton, C# replays it, then C# writes and Go replays. Both passes
# must leave the same file_key and the same row count. Called by the
# go-compat workflow with the checked-out Go baseline as $1.
set -euo pipefail
export DOTNET_ROLL_FORWARD=Major
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/../.." && pwd)"
GO_DIR="${1:?Go baseline checkout directory is required}"
OUT="$(mktemp -d)"
# Go builds source_id as <machine.no>-<format.name>; keep it aligned with the
# GOCORDIS_GO_COMPAT_SOURCE value used by the C# replay tests.
MACHINE="m1"
SOURCE_ID="${MACHINE}-readings"
DATE="2026-09-07"

make_config() {
  local db="$1" state="$2" config="$3"
  mkdir -p "$state"
  cat > "$config" <<EOF
defaults = { state_dir = "$state", date_policy = "specific", specific_date = "$DATE", batch_size = 1000 }
[[sinks]]
name = "sink"
driver = "sqlite"
dsn = "$db"
file_table = "source_files"
file_key = true
lazy_connect = true
[[formats]]
name = "readings"
match = "*.csv"
table = "readings"
sink = "sink"
dedupe_content_hash = true
layout = "flat"
columns = [
  { from = "csv", name = "record_id", column = "record_id", type = "text", required = true },
  { from = "csv", name = "reading", column = "reading", type = "text" }
]
[formats.parser]
header = true
[[format_groups]]
name = "g"
formats = ["readings"]
[[machines]]
no = "$MACHINE"
path = "$OUT/source/$DATE/readings.csv"
group = "g"
[[components]]
id = "scheduler"
type = "scheduler"
[components.config]
schedule = "daily"
time = "02:00"
EOF
}

count() {
  python3 - "$1" "$2" <<'PY'
import sqlite3, sys
connection = sqlite3.connect(sys.argv[1])
print(connection.execute(sys.argv[2]).fetchone()[0])
PY
}

mkdir -p "$OUT/source/$DATE"
printf 'record_id,reading\n1,42\n2,43\n' > "$OUT/source/$DATE/readings.csv"
make_config "$OUT/go-first.db" "$OUT/state-go-first" "$OUT/go-first.toml"

(cd "$GO_DIR" && go run ./cmd/csv-collector -config "$OUT/go-first.toml" -once)
[ "$(count "$OUT/go-first.db" 'SELECT COUNT(*) FROM readings;')" = 2 ]
[ "$(count "$OUT/go-first.db" 'SELECT COUNT(*) FROM source_files;')" = 1 ]

GOCORDIS_GO_COMPAT_DB="$OUT/go-first.db" \
GOCORDIS_GO_COMPAT_FILE="$OUT/source/$DATE/readings.csv" \
GOCORDIS_GO_COMPAT_SOURCE="$SOURCE_ID" \
  dotnet test "$ROOT/industrial/tests/Industrial.Integration.Tests/Industrial.Integration.Tests.csproj" \
    --no-build --nologo -m:1 \
    --filter FullyQualifiedName~CSharpReplayHitsTheGoFileKeyWithoutDuplicatingRows

GOCORDIS_GO_COMPAT_WRITE_DB="$OUT/csharp-first.db" \
GOCORDIS_GO_COMPAT_FILE="$OUT/source/$DATE/readings.csv" \
GOCORDIS_GO_COMPAT_SOURCE="$SOURCE_ID" \
  dotnet test "$ROOT/industrial/tests/Industrial.Integration.Tests/Industrial.Integration.Tests.csproj" \
    --no-build --nologo -m:1 \
    --filter FullyQualifiedName~CSharpWritesTheSharedSkeletonForTheGoReplay

make_config "$OUT/csharp-first.db" "$OUT/state-csharp-first" "$OUT/csharp-first.toml"
(cd "$GO_DIR" && go run ./cmd/csv-collector -config "$OUT/csharp-first.toml" -once)
[ "$(count "$OUT/csharp-first.db" 'SELECT COUNT(*) FROM readings;')" = 2 ]
[ "$(count "$OUT/csharp-first.db" 'SELECT COUNT(*) FROM source_files;')" = 1 ]

echo "GO_COMPAT_REPLAY_OK source=$OUT"
