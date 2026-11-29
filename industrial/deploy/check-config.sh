#!/usr/bin/env bash
# Static field-configuration gate. It validates the deployment contract on any
# host; it never claims that Windows service control or UNC/SMB was executed.
set -euo pipefail
CONFIG="${1:-}"
if [[ -z "$CONFIG" || ! -f "$CONFIG" ]]; then
  echo "usage: $0 <service-config.json>" >&2
  exit 2
fi
python3 -I - "$CONFIG" <<'PY'
import json, re, sys
path = sys.argv[1]
with open(path, encoding="utf-8") as stream:
    cfg = json.load(stream)

required = ["serviceName", "displayName", "dotnet", "hostAssembly", "manifest", "store", "address"]
missing = [key for key in required if not cfg.get(key)]
if missing:
    raise SystemExit("missing config fields: " + ", ".join(missing))

if cfg.get("startType") not in {"auto", "delayed-auto", "demand"}:
    raise SystemExit("startType must be auto, delayed-auto, or demand")
if not re.fullmatch(r"http://(127\.0\.0\.1|localhost):\d+", cfg["address"]):
    raise SystemExit("packaged-host service must bind to loopback behind an authenticated proxy")
if not cfg["hostAssembly"].replace("/", "\\").endswith("net10.0-windows\\Industrial.PackagedHost.dll"):
    raise SystemExit("hostAssembly must be the net10.0-windows Industrial.PackagedHost.dll")

env = cfg.get("environment")
if not isinstance(env, dict):
    raise SystemExit("environment must be a JSON object")
for key in ["GOCORDIS_INDUSTRIAL_ROOT", "GOCORDIS_INDUSTRIAL_KEY"]:
    if not str(env.get(key, "")).strip():
        raise SystemExit("missing required environment: " + key)
if not env.get("GOCORDIS_INDUSTRIAL_SOURCE_ROOT") and not env.get("GOCORDIS_INDUSTRIAL_DATA_ROOTS"):
    raise SystemExit("set GOCORDIS_INDUSTRIAL_SOURCE_ROOT or GOCORDIS_INDUSTRIAL_DATA_ROOTS")

for key in ["GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY", "GOCORDIS_INDUSTRIAL_ALLOW_TEMP_ROOT",
            "GOCORDIS_INDUSTRIAL_SEED_RESOURCE"]:
    if str(env.get(key, "false")).strip().lower() not in {"false", "0", ""}:
        raise SystemExit("forbidden production flag: " + key)
for key in env:
    if key.startswith("GOCORDIS_UNC_") or key.endswith("_CONNECTION") and key.startswith("GOCORDIS_"):
        raise SystemExit("test-only environment must not enter a service: " + key)

print("deployment config contract OK; Windows SCM execution still requires a Windows runner")
PY
