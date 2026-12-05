using Gocordis.Platform;
using Gocordis.UI.Hosts;
#if WINDOWS
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
#endif

var manifest = args.Length > 0 ? args[0] : throw new ArgumentException("manifest path required");
var store = args.Length > 1 ? args[1] : throw new ArgumentException("store path required");
var address = args.Length > 2 ? args[2] : "http://127.0.0.1:0";

// No raw factories and no composition decisions: what this product IS lives
// entirely in the manifest (gocordis.app.json) and its .gocordis-plugin
// packages. The industrial manifest declares the builtin web transport
// (gocordis-web-console) but not the generic console surfaces; the host has
// no switch that could override that choice. This entry point is a pure
// launch adapter: it only decides HOW the application starts.
var options = new PlatformHostOptions(
    manifest, store, Address: address, Host: UiHostKind.Web, HostVersion: "1.0.0");

#if WINDOWS
// One PlatformApplication, one Runtime, one lifecycle. The Windows service
// lifetime only translates SCM start/stop into the existing async lifecycle;
// it does not create a second host or a second plugin composition.
await Host.CreateDefaultBuilder()
    .UseWindowsService()
    .ConfigureServices(services =>
    {
        services.AddSingleton(options);
        services.AddHostedService<PackagedHostLifecycle>();
    })
    .Build()
    .RunAsync();
#else
await using var app = new PlatformApplication(options);
await app.StartAsync();
Console.WriteLine($"Packaged industrial console: {app.Address}");
Console.WriteLine("Press Ctrl+C to stop.");
using var shutdown = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) => { e.Cancel = true; shutdown.Cancel(); };
try { await Task.Delay(Timeout.Infinite, shutdown.Token); }
catch (OperationCanceledException) { }
#endif

#if WINDOWS
internal sealed class PackagedHostLifecycle(
    PlatformHostOptions options, ILogger<PackagedHostLifecycle> logger) : IHostedService, IAsyncDisposable
{
    private PlatformApplication? _app;

    public async Task StartAsync(CancellationToken cancellationToken)
    {
        _app = new PlatformApplication(options);
        await _app.StartAsync(cancellationToken);
        logger.LogInformation("Packaged industrial service: {Address}", _app.Address);
    }

    public async Task StopAsync(CancellationToken cancellationToken)
    {
        if (_app is not null) await _app.StopAsync(cancellationToken);
    }

    public async ValueTask DisposeAsync()
    {
        if (_app is not null) await _app.DisposeAsync();
    }
}
#endif
