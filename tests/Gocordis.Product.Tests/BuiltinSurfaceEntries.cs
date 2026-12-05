using Gocordis.Packaging;

namespace Gocordis.Product.Tests;

/// <summary>
/// The standard platform composition used by product tests: the three builtin
/// UI surfaces are ordinary manifest entries (Kind=builtin), exactly as a real
/// platform manifest declares them. A test that wants a narrower composition
/// writes its own manifest — absence of an entry is the only way a surface
/// does not load; there is no host switch.
/// </summary>
internal static class BuiltinSurfaceEntries
{
    public static readonly ApplicationPlugin[] GenericConsoleSurfaces =
    [
        new("gocordis-web-console", "[1.0,)", true, Kind: "builtin"),
        new("gocordis-control-plane-ui", "[1.0,)", true, Kind: "builtin"),
        new("gocordis-insight-ui", "[1.0,)", true, Kind: "builtin"),
    ];
}
