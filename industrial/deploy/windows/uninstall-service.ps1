param(
    [Parameter(Mandatory = $true)][string]$Name
)

$ErrorActionPreference = 'Stop'
$serviceKey = "HKLM:\SYSTEM\CurrentControlSet\Services\$Name"
$existing = & sc.exe query $Name 2>$null
if ($LASTEXITCODE -ne 0) { throw "service $Name does not exist" }

& sc.exe stop $Name | Out-Null
& sc.exe delete $Name | Out-Null
if ($LASTEXITCODE -ne 0) { throw "sc.exe delete failed with $LASTEXITCODE" }
if (Test-Path -LiteralPath $serviceKey) {
    Remove-ItemProperty -LiteralPath $serviceKey -Name Environment -ErrorAction SilentlyContinue
}
Write-Host "service $Name removed; application data and store were left untouched"
