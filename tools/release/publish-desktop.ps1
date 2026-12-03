param(
    [string]$Runtime = "win-x64",
    [string]$Output = "",
    [switch]$FrameworkDependent
)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
if ([string]::IsNullOrWhiteSpace($Output)) {
    $Output = Join-Path $root "artifacts/desktop/$Runtime"
}
$project = Join-Path $root "src/Gocordis.Desktop/Gocordis.Desktop.csproj"
$selfContained = if ($FrameworkDependent) { "false" } else { "true" }

dotnet publish $project `
    -c Release `
    -r $Runtime `
    --self-contained $selfContained `
    -p:PublishSingleFile=true `
    -p:IncludeNativeLibrariesForSelfExtract=true `
    -p:EnableCompressionInSingleFile=true `
    -p:DebugType=None `
    -p:DebugSymbols=false `
    -o $Output

if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

$exe = Join-Path $Output "Gocordis.Desktop.exe"
if (-not (Test-Path $exe)) {
    throw "publish did not produce $exe"
}
Write-Host "Desktop host: $exe"
Write-Host "Put gocordis.app.json beside the exe (or pass --manifest/--store)."
Write-Host "First run creates the desktop shortcut and per-user autostart."
