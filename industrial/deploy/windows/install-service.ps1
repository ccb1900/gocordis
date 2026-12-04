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
foreach ($property in $cfg.environment.PSObject.Properties) {
    $value = [string]$property.Value
    if ($value -match '^\$\{([A-Z0-9_]+)\}$') {
        $secret = [Environment]::GetEnvironmentVariable($matches[1])
        if ([string]::IsNullOrWhiteSpace($secret)) { throw "environment variable $($matches[1]) is not set" }
        $value = $secret
    }
    $envPairs += "$($property.Name)=$value"
}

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

New-ItemProperty -LiteralPath $serviceKey -Name Environment -PropertyType MultiString -Value $envPairs -Force | Out-Null
& sc.exe start $cfg.serviceName | Out-Null
if ($LASTEXITCODE -ne 0) { throw "sc.exe start failed with $LASTEXITCODE" }
Write-Host "service $($cfg.serviceName) installed and started"
