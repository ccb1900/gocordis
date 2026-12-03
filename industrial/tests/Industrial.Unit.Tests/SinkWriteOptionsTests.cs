using Industrial.Core;

namespace Industrial.Unit.Tests;

/// <summary>Sink identity is the Go collector's (file_key, row_number) / four-key
/// skeleton. There is no separate business-key index: keeping one would create
/// a second idempotency authority. Only write mode is a shared sink option here.</summary>
public sealed class SinkWriteOptionsTests
{
    [Theory]
    [InlineData("bad", "append")]
    [InlineData("REPLACE", "replace")]
    [InlineData("upsert", "upsert")]
    public void NormalizesWriteMode(string supplied, string expected)
    {
        var options = SinkWriteOptions.From(new Dictionary<string, object?> { ["writeMode"] = supplied });
        Assert.Equal(expected, options.WriteMode);
    }

    [Fact]
    public void UnknownLegacyBusinessKeyIsIgnoredNotPartiallyApplied()
    {
        var options = SinkWriteOptions.From(new Dictionary<string, object?>
        {
            ["writeMode"] = "upsert",
            ["businessKey"] = "serial",
        });

        Assert.Equal("upsert", options.WriteMode);
    }
}
