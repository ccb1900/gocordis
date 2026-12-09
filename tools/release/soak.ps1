param(
    [Parameter(Mandatory = $true)][string]$Exe,
    [Parameter(Mandatory = $true)][string]$Manifest,
    [Parameter(Mandatory = $true)][string]$Store,
    [string]$Address = 'http://127.0.0.1:8170',
    [double]$DurationHours = 72,
    [int]$IntervalMinutes = 5,
    [string]$Output = '',
    [string[]]$ExtraArgs = @()
)

$ErrorActionPreference = 'Stop'
if (-not (Test-Path -LiteralPath $Exe)) { throw "host not found: $Exe" }
if (-not (Test-Path -LiteralPath $Manifest)) { throw "manifest not found: $Manifest" }
if ([string]::IsNullOrWhiteSpace($Output)) {
    $Output = Join-Path (Get-Location) 'artifacts/soak-result.json'
}

$start = [Environment]::TickCount64
$deadline = (Get-Date).AddHours($DurationHours)
$samples = @()
$process = $null
$logDirectory = Split-Path -Parent $Output
if (-not [string]::IsNullOrWhiteSpace($logDirectory)) {
    New-Item -ItemType Directory -Force -Path $logDirectory | Out-Null
}
$stdout = Join-Path $logDirectory 'soak-host.out.log'
$stderr = Join-Path $logDirectory 'soak-host.err.log'
try {
    $arguments = @('--manifest', $Manifest, '--store', $Store, '--address', $Address) + $ExtraArgs
    $process = Start-Process -FilePath $Exe -ArgumentList $arguments `
        -PassThru -RedirectStandardOutput $stdout -RedirectStandardError $stderr

    while ((Get-Date) -lt $deadline) {
        Start-Sleep -Seconds ($IntervalMinutes * 60)
        if ($process.HasExited) {
            if (Test-Path -LiteralPath $stdout) {
                Write-Host '--- soak host stdout ---'
                Get-Content -LiteralPath $stdout -Tail 80
            }
            if (Test-Path -LiteralPath $stderr) {
                Write-Host '--- soak host stderr ---'
                Get-Content -LiteralPath $stderr -Tail 80
            }
            throw "host exited during soak (code $($process.ExitCode))"
        }
        $process.Refresh()
        $storeBytes = if (Test-Path -LiteralPath $Store) {
            (Get-ChildItem -LiteralPath $Store -Recurse -File -ErrorAction SilentlyContinue |
                Measure-Object -Property Length -Sum).Sum
        } else { 0 }
        $healthy = $false
        try {
            $response = Invoke-WebRequest -Uri "$Address/api/meta" -UseBasicParsing -TimeoutSec 3
            $healthy = $response.StatusCode -eq 200
        } catch { }
        $samples += [ordered]@{
            at = (Get-Date).ToUniversalTime().ToString('yyyy-MM-ddTHH:mm:ssZ')
            workingSetMb = [math]::Round($process.WorkingSet64 / 1MB, 1)
            handleCount = $process.HandleCount
            storeMb = [math]::Round($storeBytes / 1MB, 1)
            healthy = $healthy
        }
        if (-not $healthy) {
            if (Test-Path -LiteralPath $stdout) {
                Write-Host '--- soak host stdout ---'
                Get-Content -LiteralPath $stdout -Tail 80
            }
            if (Test-Path -LiteralPath $stderr) {
                Write-Host '--- soak host stderr ---'
                Get-Content -LiteralPath $stderr -Tail 80
            }
            throw "host stopped answering at $Address"
        }
    }
} finally {
    if ($process -and -not $process.HasExited) {
        $process.CloseMainWindow() | Out-Null
        if (-not $process.WaitForExit(15000)) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
    }
}

$report = [ordered]@{
    status = 'passed'
    durationHours = $DurationHours
    intervalMinutes = $IntervalMinutes
    sampleCount = $samples.Count
    elapsedMs = [Environment]::TickCount64 - $start
    note = if ($DurationHours -lt 72) {
        'Bounded soak smoke; NOT the full 72-hour field acceptance.'
    } else {
        'Equivalent-environment 72-hour soak.'
    }
    samples = $samples
}
$directory = Split-Path -Parent $Output
if (-not [string]::IsNullOrWhiteSpace($directory)) { New-Item -ItemType Directory -Force -Path $directory | Out-Null }
$report | ConvertTo-Json -Depth 6 | Set-Content -LiteralPath $Output -Encoding utf8
Write-Host "soak passed: $($samples.Count) samples -> $Output"
