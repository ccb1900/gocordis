using System.Diagnostics;
using Gocordis.Platform;
using Gocordis.UI.Hosts;

namespace Gocordis.Desktop;

internal enum PlatformState
{
    Stopped,
    Starting,
    Running,
    Stopping,
    Failed,
}

internal sealed record PlatformStatus(
    PlatformState State, string? Address, string? Error);

/// <summary>Owns exactly one PlatformApplication at a time. The tray shell
/// starts/stops it; it never constructs a second Runtime or Registry.</summary>
internal sealed class PlatformService : IAsyncDisposable
{
    private readonly DesktopOptions _options;
    private readonly DesktopLog _log;
    private readonly SemaphoreSlim _gate = new(1, 1);
    private PlatformApplication? _application;
    private PlatformStatus _status = new(PlatformState.Stopped, null, null);
    private bool _openPending;
    private bool _openOnStart = true;

    public PlatformService(DesktopOptions options, DesktopLog log)
    {
        _options = options;
        _log = log;
        _openOnStart = options.OpenBrowser;
        _openPending = options.OpenBrowser;
    }

    public PlatformStatus Status => _status;

    public event Action<PlatformStatus>? Changed;

    public async Task StartAsync()
    {
        await _gate.WaitAsync();
        try
        {
            if (_application is not null) return;
            Set(new PlatformStatus(PlatformState.Starting, null, null));
            var options = new PlatformHostOptions(
                _options.ManifestPath,
                _options.StorePath,
                Address: _options.Address,
                Host: UiHostKind.Web,
                HostVersion: "1.0.0");
            var application = new PlatformApplication(options);
            try
            {
                await application.StartAsync();
                _application = application;
                Set(new PlatformStatus(PlatformState.Running,
                    application.Address?.ToString() ?? _options.Address, null));
                _log.Write($"platform started at {_status.Address}");
                if (_openOnStart || _openPending)
                {
                    _openPending = false;
                    OpenConsole();
                }
            }
            catch (Exception exception)
            {
                _log.Error("platform start failed", exception);
                try { await application.DisposeAsync(); }
                catch (Exception cleanup) { _log.Error("failed platform cleanup", cleanup); }
                Set(new PlatformStatus(PlatformState.Failed, null, exception.Message));
            }
        }
        finally
        {
            _gate.Release();
        }
    }

    public async Task StopAsync()
    {
        await _gate.WaitAsync();
        try
        {
            if (_application is null)
            {
                if (_status.State != PlatformState.Failed)
                    Set(new PlatformStatus(PlatformState.Stopped, null, null));
                return;
            }
            Set(new PlatformStatus(PlatformState.Stopping, _status.Address, null));
            var application = _application;
            _application = null;
            try
            {
                await application.DisposeAsync();
                _log.Write("platform stopped");
                Set(new PlatformStatus(PlatformState.Stopped, null, null));
            }
            catch (Exception exception)
            {
                _log.Error("platform stop failed", exception);
                Set(new PlatformStatus(PlatformState.Failed, null, exception.Message));
            }
        }
        finally
        {
            _gate.Release();
        }
    }

    public async Task RestartAsync()
    {
        await StopAsync();
        await StartAsync();
    }

    /// <summary>A second double-click asks the running instance to open the
    /// console. If the listener is still starting the request is remembered.</summary>
    public void OpenWhenReady()
    {
        _openOnStart = false;
        if (_status.State == PlatformState.Running)
        {
            OpenConsole();
            return;
        }
        _openPending = true;
    }

    public void OpenConsole()
    {
        var address = _status.Address;
        if (string.IsNullOrWhiteSpace(address)) return;
        try
        {
            Process.Start(new ProcessStartInfo(address) { UseShellExecute = true });
        }
        catch (Exception exception)
        {
            _log.Error("opening the console failed", exception);
        }
    }

    private void Set(PlatformStatus status)
    {
        _status = status;
        Changed?.Invoke(status);
    }

    public async ValueTask DisposeAsync()
    {
        await StopAsync();
        _gate.Dispose();
    }
}
