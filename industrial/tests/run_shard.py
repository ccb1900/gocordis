"""Run one deterministic shard of the industrial integration tests.

GitHub runs four of these on separate runners. The shard is chosen by a
stable hash of the full test name, so adding a test never requires editing a
shard list, every test runs exactly once across the matrix, and a heavy class
is spread over the runners instead of concentrating in one.
"""

from __future__ import annotations

import hashlib
import subprocess
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent / "Industrial.Integration.Tests" / "Industrial.Integration.Tests.csproj"


def list_tests() -> list[str]:
    result = subprocess.run(
        ["dotnet", "test", str(PROJECT), "--no-build", "--nologo", "--list-tests"],
        check=True, capture_output=True, text=True,
    )
    return sorted({
        line.strip() for line in result.stdout.splitlines()
        if line.strip().startswith("Industrial.Tests.")
    })


def main() -> int:
    if len(sys.argv) not in (3, 4):
        print("usage: run_shard.py <shard> <total> [--dry-run]", file=sys.stderr)
        return 2
    shard, total = int(sys.argv[1]), int(sys.argv[2])
    dry_run = "--dry-run" in sys.argv
    if not 0 <= shard < total:
        print(f"shard {shard} is outside 0..{total - 1}", file=sys.stderr)
        return 2

    tests = list_tests()
    mine = [
        name for name in tests
        if int.from_bytes(hashlib.sha256(name.encode()).digest()[:4], "little") % total == shard
    ]
    print(f"shard {shard}/{total}: {len(mine)}/{len(tests)} tests")
    for name in mine:
        print(f"  {name}")
    if not mine:
        print("shard has no tests; adjust the matrix size", file=sys.stderr)
        return 1
    if dry_run:
        return 0

    expression = "|".join(f"FullyQualifiedName={name}" for name in mine)
    command = [
        "dotnet", "test", str(PROJECT), "--no-build", "--nologo", "-m:1",
        "--filter", expression, "--logger", "console;verbosity=normal",
    ]
    return subprocess.run(command).returncode


if __name__ == "__main__":
    raise SystemExit(main())
