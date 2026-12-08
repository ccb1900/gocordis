param(
    [string]$Store = (Join-Path $PSScriptRoot 'store'),
    [string]$HostVersion = '1.0.0'
)

$ErrorActionPreference = 'Stop'

$appDir = Join-Path $PSScriptRoot 'app'
$cliExe = Join-Path $PSScriptRoot 'cli\Gocordis.Cli.exe'
$cliDll = Join-Path $PSScriptRoot 'cli\Gocordis.Cli.dll'

function Invoke-Cli([string[]]$Arguments) {
    if (Test-Path -LiteralPath $cliExe) {
        & $cliExe @Arguments
    }
    elseif (Test-Path -LiteralPath $cliDll) {
        & dotnet $cliDll @Arguments
    }
    else {
        throw "CLI not found under $(Join-Path $PSScriptRoot 'cli')."
    }
    if ($LASTEXITCODE -ne 0) {
        throw "gocordis CLI failed: $($Arguments -join ' ')"
    }
}

New-Item -ItemType Directory -Force -Path $Store | Out-Null

# Dependency order: a package's declared plugin dependencies must already be
# installed when PluginStore.CheckDependencies runs.
$order = @(
    'industrial.resource',
    'industrial.credential',
    'industrial.machine',
    'industrial.workflow',
    'industrial.execution',
    'industrial.collection',
    'industrial.nodes',
    'industrial.elsa',
    'industrial.reader.json',
    'industrial.ui'
)

foreach ($id in $order) {
    $package = Join-Path $appDir "$id-1.0.0.gocordis-plugin"
    if (-not (Test-Path -LiteralPath $package)) {
        throw "missing plugin package: $package"
    }
    Write-Host "installing $id"
    Invoke-Cli @('plugin', 'install', $package, '--store', $Store, '--host-version', $HostVersion)
}

Copy-Item -LiteralPath (Join-Path $appDir 'gocordis.app.json') `
          -Destination (Join-Path $PSScriptRoot 'gocordis.app.json') -Force

Invoke-Cli @('app', 'validate', (Join-Path $PSScriptRoot 'gocordis.app.json'),
             '--store', $Store, '--host-version', $HostVersion)

Write-Host "installed $($order.Count) industrial plugins into $Store"

# Wire the desktop shell (tray, double-click, per-user autostart) to the same
# manifest/store. --install only writes the shortcut and Run key, then exits.
$desktopExe = Join-Path $PSScriptRoot 'desktop\Gocordis.Desktop.exe'
$manifestPath = Join-Path $PSScriptRoot 'gocordis.app.json'
if (Test-Path -LiteralPath $desktopExe) {
    & $desktopExe --manifest $manifestPath --store $Store --install
    if ($LASTEXITCODE -ne 0) { throw "desktop install failed with exit code $LASTEXITCODE" }
}
