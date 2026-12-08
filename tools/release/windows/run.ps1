param(
    [string]$Address = 'http://127.0.0.1:8170',
    [string]$Store = (Join-Path $PSScriptRoot 'store'),
    [switch]$ValidateOnly
)

$ErrorActionPreference = 'Stop'

# These are development-safe defaults so the RC starts out of the box. For a
# production deployment set GOCORDIS_INDUSTRIAL_KEY and do NOT set the dev-key
# opt-in; see industrial/docs/operations/field-deployment.md.
$dataDir = Join-Path $PSScriptRoot 'data'
New-Item -ItemType Directory -Force -Path $dataDir | Out-Null
$env:GOCORDIS_INDUSTRIAL_ROOT = $dataDir
$env:GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY = 'true'

$manifest = Join-Path $PSScriptRoot 'gocordis.app.json'
if (-not (Test-Path -LiteralPath $manifest)) {
    throw "manifest not found: $manifest (run install.ps1 first)"
}

$arguments = @('--manifest', $manifest, '--store', $Store, '--address', $Address)
if ($ValidateOnly) {
    $arguments += '--validate-only'
}

$exe = Join-Path $PSScriptRoot 'platform\gocordis-platform.exe'
$dll = Join-Path $PSScriptRoot 'platform\gocordis-platform.dll'
if (Test-Path -LiteralPath $exe) {
    & $exe @arguments
}
elseif (Test-Path -LiteralPath $dll) {
    & dotnet $dll @arguments
}
else {
    throw "platform host not found under $(Join-Path $PSScriptRoot 'platform')."
}
