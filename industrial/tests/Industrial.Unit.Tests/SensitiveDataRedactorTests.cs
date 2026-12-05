using Industrial.Core;

namespace Industrial.Unit.Tests;

public sealed class SensitiveDataRedactorTests
{
    [Theory]
    [InlineData("Login failed; Password=local-test-secret; User ID=collector",
        "Login failed; Password=***; User ID=***")]
    [InlineData("{\"password\":\"local-test-secret\",\"token\":\"api-test-token\"}",
        "{\"password\":***,\"token\":***}")]
    [InlineData("postgresql://collector:local-test-secret@db.example/plant",
        "postgresql://***@db.example/plant")]
    [InlineData("ConnectionString=Server=db;Password=local-test-secret; Authorization: Bearer api-test-token",
        "ConnectionString=***;Password=***; Authorization: ***")]
    public void RedactsCredentialValuesFromDiagnosticText(string input, string expected)
    {
        var result = SensitiveDataRedactor.Redact(input);

        Assert.Equal(expected, result);
        Assert.DoesNotContain("local-test-secret", result, StringComparison.Ordinal);
        Assert.DoesNotContain("api-test-token", result, StringComparison.Ordinal);
    }

    [Fact]
    public void LeavesNonCredentialDiagnosticsReadable()
    {
        const string message = "SQL Server rejected the connection with error 18456.";

        Assert.Equal(message, SensitiveDataRedactor.Redact(message));
    }
}
