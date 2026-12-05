param(
    [Parameter(Mandatory = $true)][string]$Config,
    [switch]$Force
)

$ErrorActionPreference = 'Stop'
$cfg = Get-Content -Raw -LiteralPath $Config | ConvertFrom-Json

foreach ($field in @('serviceName', 'displayName', 'dotnet', 'hostAssembly', 'manifest', 'store', 'address')) {
    if (-not $cfg.$field) { throw "missing config field: $field" }
}
foreach ($path in @($cfg.dotnet, $cfg.hostAssembly, $cfg.manifest)) {
    if (-not (Test-Path -LiteralPath $path)) { throw "path not found: $path" }
}
if (-not (Test-Path -LiteralPath $cfg.store -PathType Container)) { throw "store directory not found: $($cfg.store)" }

$envPairs = @()
$envMap = @{}
foreach ($property in $cfg.environment.PSObject.Properties) {
    $value = [string]$property.Value
    if ($value -match '^\$\{([A-Z0-9_]+)\}$') {
        $secret = [Environment]::GetEnvironmentVariable($matches[1])
        if ([string]::IsNullOrWhiteSpace($secret)) { throw "environment variable $($matches[1]) is not set" }
        $value = $secret
    }
    $envMap[$property.Name] = $value
    $envPairs += "$($property.Name)=$value"
}

function Get-Directory([string]$value, [string]$fallback) {
    $resolved = if ([string]::IsNullOrWhiteSpace($value)) { $fallback } else { $value }
    if (-not (Test-Path -LiteralPath $resolved -PathType Container)) {
        New-Item -ItemType Directory -Path $resolved -Force | Out-Null
    }
    return (Resolve-Path -LiteralPath $resolved).Path
}

$appDir = Get-Directory (Split-Path -Parent $cfg.manifest) (Split-Path -Parent $cfg.manifest)
$hostDir = Get-Directory (Split-Path -Parent $cfg.hostAssembly) (Split-Path -Parent $cfg.hostAssembly)
$dataDir = Get-Directory $envMap['GOCORDIS_INDUSTRIAL_ROOT'] (Join-Path $appDir 'data')
$sourceDir = Get-Directory $envMap['GOCORDIS_INDUSTRIAL_SOURCE_ROOT'] (Join-Path $dataDir 'source')
$logsDir = Get-Directory $cfg.logsDir (Join-Path $appDir 'logs')

$serviceKey = "HKLM:\SYSTEM\CurrentControlSet\Services\$($cfg.serviceName)"
$existing = & sc.exe query $cfg.serviceName 2>$null
if ($LASTEXITCODE -eq 0) {
    if (-not $Force) { throw "service $($cfg.serviceName) already exists; pass -Force to replace it" }
    & sc.exe stop $cfg.serviceName | Out-Null
    & sc.exe delete $cfg.serviceName | Out-Null
    if (Test-Path -LiteralPath $serviceKey) { Remove-ItemProperty -LiteralPath $serviceKey -Name Environment -ErrorAction SilentlyContinue }
}

$binPath = '"{0}" "{1}" "{2}" "{3}" "{4}"' -f $cfg.dotnet, $cfg.hostAssembly, $cfg.manifest, $cfg.store, $cfg.address
# The binPath VALUE must arrive as one argv token whose inner quotes survive
# (CommandLineToArgvW backslash escaping). Windows PowerShell 5.1 native-call
# quoting cannot express that (it mangles the token and sc.exe fails 1639),
# so the raw command line goes through Start-Process; a single -ArgumentList
# string is forwarded verbatim by both 5.1 and pwsh 7.
$createLine = 'create {0} binPath= "{1}" start= {2} displayName= "{3}"' -f `
    $cfg.serviceName, $binPath.Replace('"', '\"'), $cfg.startType, $cfg.displayName.Replace('"', '')
$created = Start-Process sc.exe -ArgumentList $createLine -Wait -PassThru -NoNewWindow
if ($created.ExitCode -ne 0) { throw "sc.exe create failed with $($created.ExitCode)" }

# Least privilege: the service runs as its own restricted virtual account,
# not LocalSystem. This is the same model the SCM acceptance script proves,
# now performed by the real installer instead of by a manual field step.
& sc.exe sidtype $cfg.serviceName restricted | Out-Null
if ($LASTEXITCODE -ne 0) { throw "sc.exe sidtype failed with $LASTEXITCODE" }
& sc.exe config $cfg.serviceName obj= "NT SERVICE\$($cfg.serviceName)" | Out-Null
if ($LASTEXITCODE -ne 0) { throw "sc.exe config obj= failed with $LASTEXITCODE" }
$accountSid = ([regex]::Match((sc.exe showsid $cfg.serviceName | Out-String), "S-1-5-80-[\d-]+")).Value
if (-not $accountSid) { throw "could not resolve the per-service SID" }

# Full control only over data the collector owns; read+execute over code.
foreach ($dir in @($dataDir, $cfg.store, $logsDir, $sourceDir)) {
    & icacls $dir /grant "*${accountSid}:(OI)(CI)F" /T | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "icacls grant failed for $dir" }
}
foreach ($dir in @($hostDir, $appDir)) {
    & icacls $dir /grant "*${accountSid}:(OI)(CI)RX" /T | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "icacls grant failed for $dir" }
}
Write-Host "least-privilege service account and ACLs configured (SID $accountSid)"

New-ItemProperty -LiteralPath $serviceKey -Name Environment -PropertyType MultiString -Value $envPairs -Force | Out-Null
& sc.exe start $cfg.serviceName | Out-Null
if ($LASTEXITCODE -ne 0) { throw "sc.exe start failed with $LASTEXITCODE" }
Write-Host "service $($cfg.serviceName) installed and started"
