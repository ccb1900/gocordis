using System.Text.Json.Nodes;

namespace Industrial.Tests;

public sealed class SensitiveDataApiBoundaryTests
{
    [Fact]
    public async Task FailedWorkflowCommandReturnsRedactedErrorText()
    {
        using var temp = new BindingTestDir();
        await using var runtime = BindingTestSupport.CreateRuntime(temp, out var api, out _);
        const string secret = "api-boundary-password";

        var error = await Assert.ThrowsAsync<InvalidOperationException>(async () =>
            await api.ExecuteAsync("industrial/run-workflow", new JsonObject
            {
                ["workflowId"] = $"Password={secret}",
            }));

        Assert.DoesNotContain(secret, error.Message, StringComparison.Ordinal);
        Assert.Contains("Password=***", error.Message, StringComparison.Ordinal);
    }
}
