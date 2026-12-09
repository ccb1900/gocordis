using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.Json;

namespace Gocordis.Desktop;

/// <summary>
/// Product environment shipped with a portable release. The desktop shell is
/// only a presentation shell: it reads the composition's environment from a
/// JSON file beside the manifest instead of owning product knowledge in code
/// or requiring a PowerShell launcher.
/// </summary>
public sealed record DesktopEnvironmentConfig(IReadOnlyDictionary<string, string> Variables)
{
    public const string FileName = "gocordis.env.json";

    public static DesktopEnvironmentConfig Empty { get; } =
        new(new Dictionary<string, string>(StringComparer.Ordinal));

    public static DesktopEnvironmentConfig Load(string manifestPath, string baseDirectory)
    {
        var manifestDirectory = Path.GetDirectoryName(Path.GetFullPath(manifestPath)) ?? baseDirectory;
        var parent = Directory.GetParent(baseDirectory)?.FullName;
        var candidates = new List<string>
        {
            Path.Combine(manifestDirectory, FileName),
            Path.Combine(baseDirectory, FileName),
        };
        if (parent is not null) candidates.Add(Path.Combine(parent, FileName));
        var path = candidates.FirstOrDefault(File.Exists);
        if (path is null) return Empty;

        var parsed = JsonSerializer.Deserialize<Dictionary<string, string>>(File.ReadAllText(path))
                     ?? new Dictionary<string, string>();
        var configDirectory = Path.GetDirectoryName(Path.GetFullPath(path)) ?? baseDirectory;
        var resolved = new Dictionary<string, string>(StringComparer.Ordinal);
        foreach (var (key, value) in parsed)
        {
            if (string.IsNullOrWhiteSpace(key) || value is null) continue;
            resolved[key] = value.StartsWith("./", StringComparison.Ordinal) ||
                            value.StartsWith(".\\", StringComparison.Ordinal)
                ? Path.GetFullPath(Path.Combine(configDirectory, value[2..]))
                : value;
        }

        return new DesktopEnvironmentConfig(resolved);
    }

    public void Apply()
    {
        foreach (var (key, value) in Variables)
        {
            Environment.SetEnvironmentVariable(key, value);
        }
    }
}
