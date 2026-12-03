using System.IO.Pipes;
using System.Security.Principal;

namespace Gocordis.Desktop;

/// <summary>One tray instance per signed-in user. A second double-click sends
/// "open" to the owner over a named pipe instead of starting a second host.</summary>
internal sealed class SingleInstance : IDisposable
{
    private readonly Mutex _mutex;
    private readonly bool _owner;
    private readonly string _pipeName;
    private readonly CancellationTokenSource _shutdown = new();
    private Task? _server;

    public SingleInstance()
    {
        var user = WindowsIdentity.GetCurrent().User?.Value
                   ?? Environment.UserName;
        var suffix = string.Concat(user.Where(char.IsLetterOrDigit));
        _pipeName = $"Gocordis.Desktop.{suffix}";
        _mutex = new Mutex(false, $@"Local\Gocordis.Desktop.{suffix}");
        try
        {
            _owner = _mutex.WaitOne(0);
        }
        catch (AbandonedMutexException)
        {
            // The previous owner died without releasing; this process is now
            // the owner and can safely take over the pipe name.
            _owner = true;
        }
    }

    public bool IsOwner => _owner;

    public event Action? OpenRequested;

    /// <summary>Start listening only after the tray has subscribed, so a
    /// second double-click during first-run setup is not lost.</summary>
    public void StartServing()
    {
        if (!_owner || _server is not null) return;
        _server = Task.Run(() => ServeAsync(_shutdown.Token));
    }

    public void SignalOpen()
    {
        try
        {
            using var client = new NamedPipeClientStream(
                ".", _pipeName, PipeDirection.Out, PipeOptions.None);
            client.Connect(1200);
            using var writer = new StreamWriter(client) { AutoFlush = true };
            writer.WriteLine("open");
        }
        catch (Exception)
        {
            // The owner may still be creating its pipe; the second click is
            // best-effort and must never start a second platform.
        }
    }

    private async Task ServeAsync(CancellationToken cancellationToken)
    {
        while (!cancellationToken.IsCancellationRequested)
        {
            try
            {
                await using var server = new NamedPipeServerStream(
                    _pipeName, PipeDirection.In, 1, PipeTransmissionMode.Byte,
                    PipeOptions.Asynchronous);
                await server.WaitForConnectionAsync(cancellationToken);
                using var reader = new StreamReader(server);
                var command = await reader.ReadLineAsync(cancellationToken);
                if (string.Equals(command, "open", StringComparison.Ordinal))
                    OpenRequested?.Invoke();
            }
            catch (OperationCanceledException)
            {
                return;
            }
            catch (IOException)
            {
                await Task.Delay(250, cancellationToken);
            }
        }
    }

    public void Dispose()
    {
        _shutdown.Cancel();
        try { _server?.Wait(TimeSpan.FromSeconds(2)); }
        catch (AggregateException) { }
        _shutdown.Dispose();
        if (_owner)
        {
            try { _mutex.ReleaseMutex(); }
            catch (ApplicationException) { }
        }
        _mutex.Dispose();
    }
}
