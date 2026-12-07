using System.Text.Json.Nodes;
using Industrial.Contracts;

namespace Industrial.Tests;

public sealed class SensitiveDataApiBoundaryTests
{
    [Fact]
    public async Task FailedWorkflowCommandReturnsRedactedErrorText()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out var ledger);
        const string secret = "api-boundary-password";

        var error = await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await api.ExecuteAsync("industrial/run-workflow", new JsonObject
            {
                ["workflowId"] = $"Password={secret}",
            }));

        Assert.DoesNotContain(secret, error.Message, StringComparison.Ordinal);
        Assert.Contains("Password=***", error.Message, StringComparison.Ordinal);
        // The same finding is persisted: the audit trail must not leak either.
        Assert.All(await ledger.ListRunsAsync(), run =>
            Assert.DoesNotContain(secret, run.Error ?? string.Empty, StringComparison.Ordinal));
    }

    [Fact]
    public async Task ResourceTestFailureAndConfigExportNeverLeakTheCredential()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out _);
        const string secret = "resource-test-password";

        Assert.True(await api.ExecuteAsync("industrial/save-credential", new JsonObject
        {
            ["id"] = "sensitive-cred", ["name"] = "Sensitive credential",
            ["kind"] = CredentialKinds.UsernamePassword,
            ["secret"] = $"{{\"username\":\"operator\",\"password\":\"{secret}\"}}",
        }));
        Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
        {
            ["id"] = "sensitive-sql", ["name"] = "Sensitive SQL", ["type"] = "sqlserver",
            ["provider"] = "local", ["credentialId"] = "sensitive-cred",
            ["config"] = new JsonObject
            {
                ["server"] = "127.0.0.1", ["database"] = "missing", ["port"] = "1",
            },
            ["enabled"] = true,
        }));

        var error = await Assert.ThrowsAsync<InvalidOperationException>(() =>
            api.ExecuteAsync("industrial/test-resource",
                new JsonObject { ["id"] = "sensitive-sql" }).AsTask());
        Assert.DoesNotContain(secret, error.Message, StringComparison.Ordinal);
        Assert.DoesNotContain(secret,
            api.Query("industrial/resource-tests")!.ToJsonString(), StringComparison.Ordinal);
        Assert.DoesNotContain(secret,
            api.Query("industrial/export-config")!.ToJsonString(), StringComparison.Ordinal);
    }
}
