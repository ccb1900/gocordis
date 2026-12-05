#!/usr/bin/env bash
# The development host no longer serves the product UI: interface modules
# bind only through installed plugin packages (UiPackageBinder). Use the
# packaged host — see industrial/docs/operations/field-deployment.md:
#   bash industrial/pack.sh /tmp/gocordis-industrial-packages
#   dotnet industrial/src/Industrial.PackagedHost/bin/Debug/net10.0/Industrial.PackagedHost.dll \
#     /tmp/gocordis-industrial-packages/gocordis.app.json \
#     /tmp/gocordis-industrial-packages/store http://127.0.0.1:8191
echo "use the packaged host (bash industrial/pack.sh <out> + Industrial.PackagedHost); the dev host serves no product UI" >&2
exit 1
