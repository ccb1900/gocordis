using System.Net;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Packaging;
using Gocordis.Platform;
using Gocordis.UI.Hosts;
using Xunit;

namespace Gocordis.Product.Tests;

/// <summary>
/// Builtin UI surfaces are ordinary manifest entries. Which surfaces exist is
/// decided ONLY by the application manifest (Kind=builtin) resolved against
/// the host catalog — never by a host-level switch, never by the package
/// store. A manifest that omits the generic console has no generic console;
/// that composition difference must not require a different host.
/// </summary>
[Collection("PlatformConsole")]
public sealed class BuiltinSurfaceCompositionTests
{
    private const string HostVersion = "1.5.0";

    [Fact]
    public async Task ManifestWithoutBuiltinSurfacesStartsAsAPureServiceHost()
    {
        using var temp = new TempDir();
        var manifestPath = temp.File("gocordis.app.json");
        await new ApplicationManifest("service-app", "1.0.0", HostVersion, [])
            .SaveAsync(manifestPath);

        await using var app = new PlatformApplication(new PlatformHostOptions(
            manifestPath, temp.Path("store"), Host: UiHostKind.Web, HostVersion: HostVersion,
            Address: "http://127.0.0.1:0"));
        await app.StartAsync();

        // No builtin declared, no builtin fiber, no transport: an empty
        // composition is legitimate, not a degraded accident.
        Assert.Null(app.WebUi);
        Assert.Null(app.Address);
        foreach (var surface in new[]
                 {
                     WebConsolePlugin.Id, "gocordis-control-plane-ui", "gocordis-insight-ui",
                 })
        {
            Assert.False(app.Registry.Entries.ContainsKey(surface),
                $"surface '{surface}' loaded although the manifest does not declare it");
        }

        Assert.DoesNotContain(app.Registry.ProtectedIds, id => id.StartsWith("gocordis-", StringComparison.Ordinal));
    }

    [Fact]
    public async Task TransportOnlyManifestLoadsTheWebTransportButNoGenericSurfaces()
    {
        // The industrial product shape: the builtin web transport (the /console
        // HTTP surface that serves packaged UI) without the generic control
        // plane / observation / insight surfaces, whose hub queries a product
        // composition does not implement.
        using var temp = new TempDir();
        var manifestPath = temp.File("gocordis.app.json");
        await new ApplicationManifest("product-app", "1.0.0", HostVersion,
        [
            new ApplicationPlugin(WebConsolePlugin.Id, "[1.0,)", true, Kind: "builtin"),
        ]).SaveAsync(manifestPath);

        await using var app = new PlatformApplication(new PlatformHostOptions(
            manifestPath, temp.Path("store"), Host: UiHostKind.Web, HostVersion: HostVersion,
            Address: "http://127.0.0.1:0"));
        await app.StartAsync();

        Assert.NotNull(app.WebUi);
        Assert.NotNull(app.Address);
        Assert.Equal(FiberState.Active, app.Registry.Entries[WebConsolePlugin.Id].Fiber!.State);
        Assert.False(app.Registry.Entries.ContainsKey("gocordis-control-plane-ui"));
        Assert.False(app.Registry.Entries.ContainsKey("gocordis-insight-ui"));

        // The transport serves the console shell, but the generic surfaces'
        // contributions are not part of this composition.
        Assert.DoesNotContain(app.Console.Ui.Pages(), page => page.Id == "plugin-control-plane");
        Assert.DoesNotContain(app.Console.Ui.Pages(), page => page.Id == "gocordis-framework");
        Assert.DoesNotContain(app.Console.Ui.Pages(), page => page.Id == "gocordis-dependencies");

        using var client = new HttpClient { BaseAddress = app.Address };
        Assert.Equal(HttpStatusCode.OK, (await client.GetAsync("/api/meta")).StatusCode);
    }

    [Fact]
    public async Task UnknownBuiltinSurfaceFailsStartWithAClearDiagnostic()
    {
        using var temp = new TempDir();
        var manifestPath = temp.File("gocordis.app.json");
        await new ApplicationManifest("typo-app", "1.0.0", HostVersion,
        [
            new ApplicationPlugin("gocordis-web-console-typo", "[1.0,)", true, Kind: "builtin"),
        ]).SaveAsync(manifestPath);

        await using var app = new PlatformApplication(new PlatformHostOptions(
            manifestPath, temp.Path("store"), Host: UiHostKind.Web, HostVersion: HostVersion));
        var error = await Assert.ThrowsAsync<InvalidOperationException>(() => app.StartAsync());
        Assert.Contains("gocordis-web-console-typo", error.Message, StringComparison.Ordinal);
        Assert.Contains("does not provide", error.Message, StringComparison.Ordinal);
    }

    [Fact]
    public async Task DisabledBuiltinEntryRemainsAValidatedEntryWithoutATransport()
    {
        using var temp = new TempDir();
        var manifestPath = temp.File("gocordis.app.json");
        await new ApplicationManifest("disabled-surface-app", "1.0.0", HostVersion,
        [
            new ApplicationPlugin(WebConsolePlugin.Id, "[1.0,)", Enabled: false, Kind: "builtin"),
        ]).SaveAsync(manifestPath);

        await using var app = new PlatformApplication(new PlatformHostOptions(
            manifestPath, temp.Path("store"), Host: UiHostKind.Web, HostVersion: HostVersion,
            Address: "http://127.0.0.1:0"));
        await app.StartAsync();

        // C40 entry semantics apply to builtins too: disabled = the
        // declaration stays validated (visible in the resolved composition),
        // but no fiber loads and no transport opens.
        var resolved = Assert.Single(app.ResolvedPlugins, plugin => plugin.Id == WebConsolePlugin.Id);
        Assert.False(resolved.Enabled);
        Assert.False(app.Registry.Entries.ContainsKey(WebConsolePlugin.Id));
        Assert.Null(app.WebUi);
        Assert.Null(app.Address);
    }

    [Fact]
    public async Task BuiltinEntryRejectsPackageEntityMetadata()
    {
        using var temp = new TempDir();
        var store = new PluginStore(temp.Path("store"), HostVersion);
        var manifest = new ApplicationManifest("locked-builtin-app", "1.0.0", HostVersion,
        [
            new ApplicationPlugin(WebConsolePlugin.Id, "[1.0,)", true,
                LockedVersion: "1.0.0", Kind: "builtin"),
        ]);

        // A builtin's implementation is the host itself; a version lock or
        // package hash can never be honored and must fail loudly, not silently.
        var error = await Assert.ThrowsAsync<InvalidDataException>(
            () => ApplicationLoader.ResolveAsync(manifest, store));
        Assert.Contains("must not declare LockedVersion", error.Message, StringComparison.Ordinal);
    }

    private sealed class TempDir : IDisposable
    {
        public TempDir()
        {
            Root = Directory.CreateTempSubdirectory("gocordis-builtin-surfaces").FullName;
        }

        public string Root { get; }

        public string Path(string relative) => System.IO.Path.Combine(Root, relative);

        public string File(string name) => System.IO.Path.Combine(Root, name);

        public void Dispose()
        {
            try { Directory.Delete(Root, recursive: true); }
            catch (IOException) { }
        }
    }
}
