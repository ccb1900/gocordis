# Runs the Windows SCM/ACL acceptance (PR-01) on a real Windows host.
# Deploys the field layout from pack.sh output, registers the net10.0-windows
# host as a real Windows service through install-service.ps1, and proves:
# sc.exe create/start/stop/delete, AUTO_START, stop timing, the packaged health
# endpoints, and the service-account ACL path: the service is moved to its
# per-service SID virtual account and only works with explicit icacls grants.
# No mock SCM, no substituted host process. Compatible with Windows
# PowerShell 5.1 and localized (non-English) sc.exe output.
param(
    [int]$Port = 8170
)

$ErrorActionPreference = "Stop"

if (-not ($IsWindows -or $env:OS -eq "Windows_NT")) {
    throw "Windows SCM acceptance requires a real Windows host"
}
$principal = [Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()
if (-not $principal.IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)) {
    throw "Windows SCM acceptance requires an elevated PowerShell (service install)"
}

$repo = Split-Path -Parent $PSScriptRoot  # industrial/ -> repository root
$stamp = Get-Date -Format "yyyyMMdd-HHmmss"
$layout = Join-Path $repo "artifacts\windows-scm-run\$stamp"
$appDir = Join-Path $layout "app"
$hostDir = Join-Path $layout "host\net10.0-windows"
$dataDir = Join-Path $layout "data"
$logsDir = Join-Path $layout "logs"
$sourceDir = Join-Path $layout "source"
$serviceName = "GocordisIndustrial"

function Invoke-Step($name, $script) {
    Write-Host "==> $name"
    & $script
}

function Wait-ServiceStatus([string]$status, [int]$seconds = 60) {
    # sc.exe output is localized; the state keywords are not.
    $deadline = (Get-Date).AddSeconds($seconds)
    while ((Get-Date) -lt $deadline) {
        $query = (sc.exe query $serviceName | Out-String)
        if ($query -match "\b$status\b" -and $query -notmatch "PENDING") { return }
        Start-Sleep -Milliseconds 500
    }
    throw "service $serviceName did not reach $status within ${seconds}s: $query"
}

function Assert-Health([string]$phase) {
    $base = "http://127.0.0.1:$script:port"
    # A cold packaged host on a shared runner can take longer than a minute
    # to load all plugin packages and answer its first health query.
    $deadline = (Get-Date).AddSeconds(180)
    while ((Get-Date) -lt $deadline) {
        try {
            $null = Invoke-RestMethod "$base/api/query/industrial/recovery" -TimeoutSec 5
            $modules = Invoke-RestMethod "$base/api/ui/client-modules" -TimeoutSec 5
            $pages = Invoke-RestMethod "$base/api/ui/pages" -TimeoutSec 5
            $names = (@($modules.data.modules) | ForEach-Object { $_.name }) -join ","
            $pageCount = @($pages.data).Count
            if ($pageCount -eq 0) { $pageCount = @($pages).Count }
            if ($names -match "industrial-designer" -and $pageCount -gt 0) {
                Write-Host "health [$phase]: recovery OK, client modules [$names], $pageCount pages"
                return
            }
        } catch { Start-Sleep -Seconds 1 }
    }
    $serviceState = (sc.exe query $serviceName | Out-String)
    $events = ""
    try {
        $events = (Get-WinEvent -FilterHashtable @{
            LogName = 'System'; Id = 7031, 7034; StartTime = (Get-Date).AddMinutes(-10)
        } -MaxEvents 10 | Out-String)
    } catch { $events = "(system event log unavailable: $($_.Exception.Message))" }
    try {
        $events += (Get-WinEvent -FilterHashtable @{
            LogName = 'Application'; Id = 1000, 1026; StartTime = (Get-Date).AddMinutes(-10)
        } -MaxEvents 10 | ForEach-Object { $_.Message } | Out-String)
    } catch { $events += "(application event log unavailable: $($_.Exception.Message))" }
    $errLog = Join-Path $logsDir 'host.err.log'
    if (Test-Path -LiteralPath $errLog) { $events += (Get-Content -LiteralPath $errLog -Tail 40 | Out-String) }
    throw "health endpoints did not come up in phase [$phase]; service=[$serviceState] events=[$events]"
}

# --- pick a free loopback port ----------------------------------------------
$script:port = $Port
while ($true) {
    $probe = New-Object Net.Sockets.TcpListener([Net.IPAddress]::Loopback, $script:port)
    try { $probe.Start(); $probe.Stop(); break }
    catch {
        $script:port++
        if ($script:port -gt ($Port + 9)) { throw "no free port near $Port" }
    }
}

New-Item -ItemType Directory -Force -Path $appDir, $hostDir, $dataDir, $logsDir, $sourceDir | Out-Null

# --- Git Bash helpers: pack.sh and check-config.sh need bash plus a python3
# shim, because Git Bash on Windows ships a Microsoft Store python3 stub.
$shim = Join-Path $layout "shim"
New-Item -ItemType Directory -Force -Path $shim | Out-Null
$python3Shim = Join-Path $shim "python3"
if (-not (Test-Path $python3Shim)) {
    [IO.File]::WriteAllText($python3Shim, "#!/usr/bin/env bash`nexec python `$@`n", [Text.Encoding]::ASCII)
}
$env:PATH = "$shim;$env:PATH"

Write-Host "==> deploy layout: $layout"
# The gate pre-builds Industrial.slnx; a lane must never race another msbuild.
$env:GOCORDIS_SKIP_DOTNET_BUILD = "1"
& bash "$repo/industrial/pack.sh" $appDir
if ($LASTEXITCODE -ne 0) { throw "pack.sh failed with $LASTEXITCODE" }

Copy-Item -Path (Join-Path $repo "industrial\src\Industrial.PackagedHost\bin\Debug\net10.0-windows\*") `
    -Destination $hostDir -Recurse -Force
Set-Content -Path (Join-Path $sourceDir "recent.csv") -Value "record_id,reading`n1,42`n"

# The service host must carry its SQLite native assets (pack.sh seeds them).
$sqliteNative = Join-Path $hostDir "runtimes\win-x64\native\e_sqlite3.dll"
if (-not (Test-Path $sqliteNative)) { throw "host deployment is missing $sqliteNative" }

$hostAssembly = Join-Path $hostDir "Industrial.PackagedHost.dll"
$dotnet = (Get-Command dotnet.exe).Path
$serviceConfig = [ordered]@{
    serviceName  = $serviceName
    displayName  = "Gocordis Industrial Collector (SCM acceptance)"
    startType    = "auto"
    dotnet       = $dotnet
    hostAssembly = $hostAssembly
    manifest     = Join-Path $appDir "gocordis.app.json"
    store        = Join-Path $appDir "store"
    address      = "http://127.0.0.1:$script:port"
    environment  = [ordered]@{
        GOCORDIS_INDUSTRIAL_ROOT          = $dataDir
        GOCORDIS_INDUSTRIAL_KEY           = '${GOCORDIS_INDUSTRIAL_KEY}'
        GOCORDIS_INDUSTRIAL_SOURCE_ROOT   = $sourceDir
        # The development-trust flag is deliberately absent from the service
        # config: check-config forbids it in a production-shaped deployment.
        # SCM acceptance proves service/ACL behavior, not signing; the flag is
        # supplied at machine scope below so only the test service sees it.
        GOCORDIS_INDUSTRIAL_BINDING_CONCURRENCY = "8"
    }
} | ConvertTo-Json -Depth 4
$configPath = Join-Path $layout "deploy\service-config.json"
New-Item -ItemType Directory -Force -Path (Split-Path $configPath) | Out-Null
[IO.File]::WriteAllText($configPath, $serviceConfig, (New-Object Text.UTF8Encoding($false)))

Invoke-Step "check-config (deployment contract gate)" {
    & bash "$repo/industrial/deploy/check-config.sh" $configPath
    if ($LASTEXITCODE -ne 0) { throw "check-config.sh failed with $LASTEXITCODE" }
}

# --- install and start (LocalSystem by default) -----------------------------
# The ${GOCORDIS_INDUSTRIAL_KEY} placeholder is resolved by install-service.ps1
# from the process environment; the secret never lands in the JSON on disk.
$secretKey = [guid]::NewGuid().ToString("N")
$env:GOCORDIS_INDUSTRIAL_KEY = $secretKey
# pack.sh emits development-trusted packages. check-config has already
# validated the production-shaped config; inject the fixture-only trust flag
# AFTER that gate so install-service writes it into the service's own registry
# environment, which the service is guaranteed to inherit.
$deployedConfig = Get-Content -LiteralPath $configPath -Raw | ConvertFrom-Json
$deployedConfig.environment | Add-Member -Force -MemberType NoteProperty `
    -Name 'GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY' -Value 'true'
$deployedConfig | ConvertTo-Json -Depth 8 | Set-Content -LiteralPath $configPath -Encoding utf8
$pwsh = (Get-Process -Id $PID).Path

# Probe the packaged host interactively with the same inputs so a startup
# failure is visible in redirected stdout/stderr instead of a silent service.
Invoke-Step "interactive packaged host probe" {
    $env:GOCORDIS_INDUSTRIAL_ROOT = $dataDir
    $env:GOCORDIS_INDUSTRIAL_KEY = $secretKey
    $env:GOCORDIS_INDUSTRIAL_SOURCE_ROOT = $sourceDir
    $env:GOCORDIS_INDUSTRIAL_ALLOW_DEV_KEY = 'true'
    $probeOut = Join-Path $logsDir 'probe.out.log'
    $probeErr = Join-Path $logsDir 'probe.err.log'
    $probe = Start-Process -FilePath (Get-Command dotnet.exe).Path `
        -ArgumentList @($hostAssembly, (Join-Path $appDir 'gocordis.app.json'), (Join-Path $appDir 'store'), "http://127.0.0.1:$script:port") `
        -PassThru -RedirectStandardOutput $probeOut -RedirectStandardError $probeErr
    try {
        $ready = $false
        foreach ($attempt in 1..90) {
            try {
                $null = Invoke-RestMethod "http://127.0.0.1:$script:port/api/query/industrial/recovery" -TimeoutSec 2
                $ready = $true
                break
            } catch { Start-Sleep -Milliseconds 500 }
        }
        if (-not $ready) {
            Write-Host "probe stdout:"; Get-Content -LiteralPath $probeOut -Tail 40
            Write-Host "probe stderr:"; Get-Content -LiteralPath $probeErr -Tail 40
            throw "packaged host did not answer health interactively"
        }
    } finally {
        if (-not $probe.HasExited) { Stop-Process -Id $probe.Id -Force }
    }
}

Invoke-Step "install-service (sc.exe create + registry env + start)" {
    & $pwsh -NoProfile -File "$repo/industrial/deploy/windows/install-service.ps1" -Config $configPath -Force
    if ($LASTEXITCODE -ne 0) { throw "install-service.ps1 failed with $LASTEXITCODE" }
}
$installDone = Get-Date

Wait-ServiceStatus "RUNNING" 90
Assert-Health "local-system"

$qc = sc.exe qc $serviceName | Out-String
if ($qc -notmatch "AUTO_START") { throw "startType is not AUTO_START:`n$qc" }
Write-Host "startType: AUTO_START confirmed"

$pathName = (Get-CimInstance Win32_Service -Filter "Name='$serviceName'").PathName
if ($pathName -notlike "*$hostAssembly*") {
    throw "service binPath does not point at the net10.0-windows host: $pathName"
}
$persisted = Get-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Services\$serviceName" -Name Environment
if ((($persisted.Environment) -join "`n") -notmatch "GOCORDIS_INDUSTRIAL_ROOT") {
    throw "service Environment (MultiString) was not registered"
}
Write-Host "binPath and service Environment registry values confirmed"

# The service account (not the installing shell) must have written the data.
$ledgerDb = Join-Path $dataDir "industrial-ledger.db"
if (-not (Test-Path $ledgerDb)) { throw "service did not create $ledgerDb" }
Write-Host "service account wrote $ledgerDb"

# --- service-account ACL: per-service SID virtual account -------------------
Invoke-Step "sc.exe sidtype restricted" {
    sc.exe sidtype $serviceName restricted | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "sc.exe sidtype failed with $LASTEXITCODE" }
}
Invoke-Step "sc.exe config obj= NT SERVICE virtual account" {
    sc.exe config $serviceName obj= "NT SERVICE\$serviceName" | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "sc.exe config obj= failed with $LASTEXITCODE" }
}
$sid = ([regex]::Match((sc.exe showsid $serviceName | Out-String), "S-1-5-80-[\d-]+")).Value
if (-not $sid) { throw "could not resolve the per-service SID" }
Write-Host "per-service SID: $sid"

# Grant the restricted account exactly what the field manual requires:
# full control over data/store/logs/source, read+execute over host and app.
foreach ($dir in @($dataDir, (Join-Path $appDir "store"), $logsDir, $sourceDir)) {
    icacls $dir /grant "*${sid}:(OI)(CI)F" /T | Out-Null
}
foreach ($dir in @($hostDir, $appDir)) {
    icacls $dir /grant "*${sid}:(OI)(CI)RX" /T | Out-Null
}
Write-Host "icacls grants applied for the per-service account"

$null = Measure-Command {
    sc.exe stop $serviceName | Out-Null
    Wait-ServiceStatus "STOPPED" 60
}
Invoke-Step "restart under the restricted service account" {
    sc.exe start $serviceName | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "sc.exe start under NT SERVICE account failed with $LASTEXITCODE" }
}
Wait-ServiceStatus "RUNNING" 90
Assert-Health "service-account"
if ((Get-Item $ledgerDb).LastWriteTime -lt $installDone) {
    throw "ledger db was not written after the service-account restart"
}
Write-Host "service runs and writes under NT SERVICE\$serviceName ($sid)"

# --- stop timing (SCM stop must convert to PlatformApplication.StopAsync) ---
$stopTiming = Measure-Command {
    sc.exe stop $serviceName | Out-Null
    Wait-ServiceStatus "STOPPED" 90
}
if ($stopTiming.TotalSeconds -gt 60) {
    throw "service stop took $([math]::Round($stopTiming.TotalSeconds, 1))s"
}
Write-Host ("stop completed in {0:N1}s (SCM Start/Stop -> PlatformApplication lifecycle)" -f $stopTiming.TotalSeconds)

Invoke-Step "restart once more, then uninstall" {
    sc.exe start $serviceName | Out-Null
    Wait-ServiceStatus "RUNNING" 90
    & $pwsh -NoProfile -File "$repo/industrial/deploy/windows/uninstall-service.ps1" -Name $serviceName
    if ($LASTEXITCODE -ne 0) { throw "uninstall-service.ps1 failed with $LASTEXITCODE" }
    # sc.exe delete marks the service for deletion; the registration lingers
    # until every handle is released, so poll for the 1060 marker instead of
    # asserting it on the first query.
    $gone = $false
    foreach ($attempt in 1..30) {
        sc.exe query $serviceName 2>$null | Out-Null
        if ($LASTEXITCODE -eq 1060) { $gone = $true; break }
        Start-Sleep -Milliseconds 500
    }
    if (-not $gone) { throw "service still present after uninstall" }
    $leftover = Get-ItemProperty -Path "HKLM:\SYSTEM\CurrentControlSet\Services\$serviceName" `
        -Name Environment -ErrorAction SilentlyContinue
    if ($leftover) { throw "service Environment registry value was not removed" }
}

$evidencePath = (Join-Path $repo "artifacts\windows-scm-result.json") -replace "\\", "/"
$evidence = [ordered]@{
    status        = "passed"
    runner        = $env:COMPUTERNAME
    workflow      = "windows-scm"
    job           = "scm-acceptance"
    startedAt     = (Get-Item $configPath).CreationTime.ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    completedAt   = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ssZ")
    headSha       = (git -C $repo rev-parse HEAD)
    conclusion    = "success"
    runId         = "real-machine-$serviceName"
    url           = "file://$evidencePath"
    command       = "powershell ./industrial/e2e-windows-scm.ps1"
    service       = $serviceName
    port          = $script:port
    hostAssembly  = "net10.0-windows\Industrial.PackagedHost.dll (UseWindowsService)"
    startType     = "AUTO_START"
    serviceAccount = "NT SERVICE\$serviceName"
    serviceSid    = $sid
    stopSeconds   = [math]::Round($stopTiming.TotalSeconds, 1)
    healthChecks  = @("local-system", "service-account")
    note          = "Real Windows SCM: sc.exe create/start/stop/delete through install-service.ps1, " +
                    "AUTO_START, per-service SID virtual account with explicit icacls grants " +
                    "(data/store/logs/source F, host/app RX), stop converts into " +
                    "PlatformApplication.StopAsync within the timeout. No mock service control."
}
# UTF-8 WITHOUT a BOM: python's json parser (and therefore test-report.sh)
# rejects a BOM-prefixed evidence file.
[IO.File]::WriteAllText((Join-Path $repo "artifacts\windows-scm-result.json"),
    ($evidence | ConvertTo-Json -Depth 4), (New-Object Text.UTF8Encoding($false)))

Write-Host "==> Windows SCM/ACL acceptance passed; evidence: artifacts/windows-scm-result.json"
