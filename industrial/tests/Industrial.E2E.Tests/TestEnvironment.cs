using System.Runtime.CompilerServices;

namespace Industrial.E2E.Tests;

/// <summary>Pins the deployment default business timezone. Product code now
/// falls back to the HOST zone, so a test that computes "yesterday" in UTC
/// would otherwise flip between 00:00 and 08:00 on a UTC+8 machine.</summary>
internal static class TestEnvironment
{
    [ModuleInitializer]
    internal static void PinDeploymentDefaults() =>
        Environment.SetEnvironmentVariable("GOCORDIS_INDUSTRIAL_TIMEZONE", "UTC");
}
