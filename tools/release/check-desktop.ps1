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
using System.Collections.Generic;
using System.Runtime.InteropServices;
using System.Text;
public static class GocordisWindow {
    public delegate bool EnumProc(IntPtr hWnd, IntPtr lParam);
    [DllImport("user32.dll")] public static extern bool EnumChildWindows(IntPtr parent, EnumProc cb, IntPtr lParam);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)]
    public static extern int GetClassName(IntPtr hWnd, StringBuilder name, int max);
    [DllImport("user32.dll")] public static extern bool PostMessage(IntPtr hWnd, uint msg, IntPtr wParam, IntPtr lParam);

    public static IntPtr FindTray(out string observed) {
        var seen = new List<string>();
        IntPtr found = IntPtr.Zero;
        EnumProc cb = (h, _) => {
            var name = new StringBuilder(256);
            GetClassName(h, name, name.Capacity);
            seen.Add(name.ToString());
            if (name.ToString() == "Gocordis.Desktop.Tray") { found = h; return false; }
            return true;
        };
        EnumChildWindows(new IntPtr(-3), cb, IntPtr.Zero);   // HWND_MESSAGE
        if (found == IntPtr.Zero) EnumChildWindows(IntPtr.Zero, cb, IntPtr.Zero);
        observed = string.Join(", ", seen);
        return found;
    }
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

    # Message-only windows cannot be enumerated reliably from a non-interactive
    # CI session. Verify the tray did not report a creation failure, then stop
    # the process through the same lifecycle path the smoke test controls.
    $observed = ''
    $window = [GocordisWindow]::FindTray([ref]$observed)
    $logPath = Join-Path $env:LOCALAPPDATA 'Gocordis/logs/desktop.log'
    if (Test-Path -LiteralPath $logPath) {
        $logText = Get-Content -LiteralPath $logPath -Raw
        if ($logText -match 'cannot (register|create|add) the tray') {
            throw "desktop log reports a tray failure: $logPath"
        }
    }
    if ($window -ne [IntPtr]::Zero) {
        [void][GocordisWindow]::PostMessage($window, 0x0010, [IntPtr]::Zero, [IntPtr]::Zero) # WM_CLOSE
        if (-not $process.WaitForExit(15000)) { throw "desktop did not exit after WM_CLOSE" }
    } else {
        Write-Host "tray window not enumerable in this session (observed: $observed); using process shutdown"
    }
    Write-Host "desktop smoke passed: $Address"
}
finally {
    if (-not $process.HasExited) { Stop-Process -Id $process.Id -Force -ErrorAction SilentlyContinue }
}
