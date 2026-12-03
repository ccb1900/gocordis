using System.Text;

namespace Gocordis.Desktop;

/// <summary>Small append-only desktop log. The platform has no console when
/// launched as a WinExe, so the tray's only durable diagnostics live here.</summary>
internal sealed class DesktopLog : IDisposable
{
    private const long MaxBytes = 2 * 1024 * 1024;
    private readonly object _gate = new();
    private readonly string _path;
    private StreamWriter? _writer;

    public DesktopLog(string path)
    {
        _path = path;
        Directory.CreateDirectory(System.IO.Path.GetDirectoryName(path)!);
        RotateIfNeeded();
        _writer = new StreamWriter(new FileStream(
            path, FileMode.Append, FileAccess.Write, FileShare.ReadWrite),
            new UTF8Encoding(encoderShouldEmitUTF8Identifier: false))
        {
            AutoFlush = true,
        };
    }

    public string Path => _path;

    public void Write(string message)
    {
        lock (_gate)
        {
            _writer?.WriteLine($"{DateTimeOffset.Now:O} {message}");
        }
    }

    public void WriteLine(string message) => Write(message);

    public void Error(string message, Exception exception) =>
        Write($"ERROR {message}: {exception.GetType().Name}: {exception.Message}" +
              Environment.NewLine + exception);

    public TextWriter Tee(TextWriter? original) =>
        new TeeTextWriter(this, original ?? TextWriter.Null);

    private void RotateIfNeeded()
    {
        var info = new FileInfo(_path);
        if (!info.Exists || info.Length < MaxBytes) return;
        var previous = _path + ".1";
        try
        {
            File.Delete(previous);
            File.Move(_path, previous);
        }
        catch (IOException)
        {
            // A locked old log must not prevent the desktop from starting.
        }
    }

    public void Dispose()
    {
        lock (_gate)
        {
            _writer?.Dispose();
            _writer = null;
        }
    }

    private sealed class TeeTextWriter(DesktopLog log, TextWriter inner) : TextWriter
    {
        public override Encoding Encoding => inner.Encoding;

        public override void Write(char value)
        {
            inner.Write(value);
            log.Write(value.ToString());
        }

        public override void Write(string? value)
        {
            inner.Write(value);
            if (!string.IsNullOrEmpty(value)) log.Write(value);
        }

        public override void WriteLine(string? value)
        {
            inner.WriteLine(value);
            log.Write(value ?? string.Empty);
        }
    }
}
