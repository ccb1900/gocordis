param(
    [Parameter(Mandatory = $true)][string]$Manifest,
    [Parameter(Mandatory = $true)][string]$Store,
    [Parameter(Mandatory = $true)][string]$Exe
)

$ErrorActionPreference = 'Stop'
$runKey = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Run'
$valueName = 'GocordisDesktop'
$shortcut = Join-Path ([Environment]::GetFolderPath('DesktopDirectory')) 'Gocordis.lnk'

# --quiet keeps the headless CI run free of modal MessageBoxes while taking
# the exact same install/uninstall path a user gets from the tray.
function Invoke-Desktop([string[]]$Arguments) {
    # The desktop exe is a GUI-subsystem single file; PowerShell's `&` does not
    # wait for it and leaves $LASTEXITCODE unset. Start-Process -Wait is reliable.
    $info = [System.Diagnostics.ProcessStartInfo]::new($Exe)
    $info.UseShellExecute = $false
    foreach ($arg in $Arguments) { $info.ArgumentList.Add($arg) }
    $process = [System.Diagnostics.Process]::Start($info)
    $process.WaitForExit()
    if ($process.ExitCode -ne 0) {
        throw "desktop $($Arguments -join ' ') failed with exit code $($process.ExitCode)"
    }
}

Invoke-Desktop @('--manifest', $Manifest, '--store', $Store, '--install', '--quiet')

$value = (Get-ItemProperty -Path $runKey -Name $valueName -ErrorAction SilentlyContinue).$valueName
if ([string]::IsNullOrWhiteSpace($value)) { throw "autostart Run value '$valueName' was not created" }
if (-not (Test-Path -LiteralPath $shortcut)) { throw "desktop shortcut was not created: $shortcut" }
Write-Host "desktop integration installed: autostart=[$value] shortcut=[$shortcut]"

Invoke-Desktop @('--manifest', $Manifest, '--store', $Store, '--uninstall', '--quiet')

$after = (Get-ItemProperty -Path $runKey -Name $valueName -ErrorAction SilentlyContinue).$valueName
if (-not [string]::IsNullOrWhiteSpace($after)) { throw "autostart Run value was not removed" }
if (Test-Path -LiteralPath $shortcut) { throw "desktop shortcut was not removed" }
Write-Host 'desktop integration removed; data and plugins were kept'
