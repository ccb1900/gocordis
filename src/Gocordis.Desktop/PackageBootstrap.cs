using System.Diagnostics;
using System.Text.Json;

namespace Gocordis.Desktop;

/// <summary>
/// First-run deployment of a portable release. The desktop shell remains a
/// presentation/startup shell: it only drives the shipped CLI to install the
/// ordinary plugin packages into the store owned by the one PlatformApplication.
/// </summary>
internal static class PackageBootstrap
{
    public static IReadOnlyList<string> ReadOrder(string releaseRoot)
    {
        var path = Path.Combine(releaseRoot, "app", "install-order.json");
        if (!File.Exists(path)) return [];
        try
        {
            return JsonSerializer.Deserialize<string[]>(File.ReadAllText(path)) ?? [];
        }
        catch (JsonException)
        {
            return [];
        }
    }

    public static bool IsInstalled(string store)
    {
        var path = Path.Combine(store, "installed.json");
        if (!File.Exists(path)) return false;
        try
        {
            using var document = JsonDocument.Parse(File.ReadAllText(path));
            return document.RootElement.TryGetProperty("Plugins", out var plugins) &&
                   plugins.GetArrayLength() > 0;
        }
        catch (JsonException)
        {
            return false;
        }
    }

    public static bool EnsureInstalled(string executableDirectory, string store, DesktopLog log)
    {
        if (IsInstalled(store)) return true;

        var releaseRoot = Directory.GetParent(executableDirectory)?.FullName ?? executableDirectory;
        var order = ReadOrder(releaseRoot);
        if (order.Count == 0)
        {
            log.Write("ERROR no install-order.json in the release; cannot install plugin packages");
            return false;
        }

        var cli = Path.Combine(releaseRoot, "cli", "Gocordis.Cli.exe");
        if (!File.Exists(cli))
        {
            log.Write($"ERROR CLI not found: {cli}");
            return false;
        }

        Directory.CreateDirectory(store);
        foreach (var id in order)
        {
            var package = Path.Combine(releaseRoot, "app", $"{id}-1.0.0.gocordis-plugin");
            if (!File.Exists(package))
            {
                log.Write($"ERROR missing plugin package: {package}");
                return false;
            }

            var start = new ProcessStartInfo(cli)
            {
                UseShellExecute = false,
                RedirectStandardOutput = true,
                RedirectStandardError = true,
                CreateNoWindow = true,
            };
            start.ArgumentList.Add("plugin");
            start.ArgumentList.Add("install");
            start.ArgumentList.Add(package);
            start.ArgumentList.Add("--store");
            start.ArgumentList.Add(store);
            start.ArgumentList.Add("--host-version");
            start.ArgumentList.Add("1.0.0");
            using var process = Process.Start(start);
            if (process is null)
            {
                log.Write($"ERROR failed to start CLI for {id}");
                return false;
            }

            var stdout = process.StandardOutput.ReadToEnd();
            var stderr = process.StandardError.ReadToEnd();
            process.WaitForExit();
            log.Write($"install {id}: exit={process.ExitCode} {stdout.Trim()} {stderr.Trim()}");
            if (process.ExitCode != 0)
            {
                log.Write($"ERROR plugin install failed: {id}");
                return false;
            }
        }

        return true;
    }
}
