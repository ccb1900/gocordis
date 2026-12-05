using System.Runtime.CompilerServices;

namespace Industrial.Tests;

/// <summary>Process-wide settings the tests rely on. The product's fallback
/// business timezone is the deployment default, then the host's local zone.
/// Tests compute their dates from UTC, so the deployment default is pinned
/// here instead of being repeated in every runtime helper.</summary>
internal static class TestEnvironment
{
    [ModuleInitializer]
    internal static void PinDeploymentDefaults() =>
        Environment.SetEnvironmentVariable("GOCORDIS_INDUSTRIAL_TIMEZONE", "UTC");
}
