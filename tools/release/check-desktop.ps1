param(
    [Parameter(Mandatory = $true)][string]$Manifest,
    [Parameter(Mandatory = $true)][string]$Store,
    [string]$Exe = "",
    [string]$Address = "http://127.0.0.1:18170",
    [int]$TimeoutSeconds = 45
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
if ([string]::IsNullOrWhiteSpace($Exe)) {
    $Exe = Join-Path $root "artifacts/desktop/win-x64/Gocordis.Desktop.exe"
}
if (-not (Test-Path $Exe)) { throw "desktop executable not found: $Exe" }
if (-not (Test-Path $Manifest)) { throw "manifest not found: $Manifest" }

Add-Type @"
using System;
using System.Runtime.InteropServices;
public static class GocordisWindow {
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern IntPtr FindWindowEx(IntPtr parent, IntPtr after, string className, string windowName);
    [DllImport("user32.dll")]
    public static extern bool PostMessage(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);
}
"@

$startInfo = [System.Diagnostics.ProcessStartInfo]::new($Exe)
$startInfo.UseShellExecute = $false
$startInfo.ArgumentList.Add("--manifest")
$startInfo.ArgumentList.Add((Resolve-Path $Manifest).Path)
$startInfo.ArgumentList.Add("--store")
$startInfo.ArgumentList.Add((Resolve-Path $Store).Path)
$startInfo.ArgumentList.Add("--address")
$startInfo.ArgumentList.Add($Address)
$startInfo.ArgumentList.Add("--no-browser")
$startInfo.ArgumentList.Add("--no-first-run")
$process = [System.Diagnostics.Process]::Start($startInfo)
try {
    $deadline = (Get-Date).AddSeconds($TimeoutSeconds)
    $ready = $false
    while ((Get-Date) -lt $deadline) {
        if ($process.HasExited) {
            throw "desktop exited before becoming ready (exit code $($process.ExitCode)); see $env:LOCALAPPDATA\Gocordis\logs\desktop.log"
        }
        try {
            $response = Invoke-WebRequest -Uri "$Address/api/query/runtime/snapshot" -UseBasicParsing -TimeoutSec 2
            if ($response.StatusCode -eq 200) { $ready = $true; break }
        } catch { Start-Sleep -Milliseconds 500 }
    }
    if (-not $ready) { throw "desktop listener did not become ready at $Address" }

    # The tray uses a message-only window (HWND_MESSAGE = -3); FindWindow only
    # searches top-level windows, so look under HWND_MESSAGE explicitly.
    $window = [GocordisWindow]::FindWindowEx([IntPtr](-3), [IntPtr]::Zero,
        "Gocordis.Desktop.Tray", $null)
    if ($window -eq [IntPtr]::Zero) { throw "tray window was not created" }
    [void][GocordisWindow]::PostMessage($window, 0x0010, [IntPtr]::Zero, [IntPtr]::Zero) # WM_CLOSE
    if (-not $process.WaitForExit(15000)) { throw "desktop did not exit after WM_CLOSE" }
    Write-Host "desktop smoke passed: $Address"
}
finally {
    if (-not $process.HasExited) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
}
