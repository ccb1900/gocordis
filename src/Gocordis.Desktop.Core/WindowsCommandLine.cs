using System.Text;

namespace Gocordis.Desktop;

/// <summary>Windows command-line quoting for shortcut and Run-key values.
/// Kept platform-neutral so the exact command is unit-tested on any build host.</summary>
public static class WindowsCommandLine
{
    public static string Quote(string value)
    {
        ArgumentNullException.ThrowIfNull(value);
        if (value.Length == 0) return "\"\"";
        if (value.IndexOfAny([' ', '\t', '"']) < 0) return value;

        var builder = new StringBuilder(value.Length + 8);
        builder.Append('"');
        var backslashes = 0;
        foreach (var character in value)
        {
            if (character == '\\')
            {
                backslashes++;
                continue;
            }
            if (character == '"')
            {
                builder.Append('\\', backslashes * 2 + 1);
                builder.Append('"');
                backslashes = 0;
                continue;
            }
            builder.Append('\\', backslashes);
            backslashes = 0;
            builder.Append(character);
        }
        builder.Append('\\', backslashes * 2);
        builder.Append('"');
        return builder.ToString();
    }

    public static string Build(string executable, IEnumerable<string> arguments)
    {
        ArgumentNullException.ThrowIfNull(executable);
        ArgumentNullException.ThrowIfNull(arguments);
        return Quote(executable) + " " + string.Join(" ", arguments.Select(Quote));
    }
}
