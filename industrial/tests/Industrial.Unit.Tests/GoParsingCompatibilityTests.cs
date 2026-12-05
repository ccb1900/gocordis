using System.Text;
using Industrial.Contracts;
using Industrial.Core;

namespace Industrial.Unit.Tests;

/// <summary>Parsing rules that must match the Go collector because both write
/// into the same production target tables. Any divergence silently changes a
/// business value or turns a bad value into a plausible one.</summary>
public sealed class GoParsingCompatibilityTests
{
    [Theory]
    [InlineData("1", true)]
    [InlineData("t", true)]
    [InlineData("T", true)]
    [InlineData("TRUE", true)]
    [InlineData("true", true)]
    [InlineData("True", true)]
    [InlineData("0", false)]
    [InlineData("f", false)]
    [InlineData("F", false)]
    [InlineData("FALSE", false)]
    [InlineData("false", false)]
    [InlineData("False", false)]
    public void BoolAcceptsExactlyTheGoParseBoolSet(string raw, bool expected) =>
        Assert.Equal(expected, SinkColumns.ParseBool(raw));

    [Theory]
    [InlineData("yes")]
    [InlineData("on")]
    [InlineData("2")]
    [InlineData("")]
    public void BoolRejectsAnythingGoRejects(string raw) =>
        Assert.Throws<FormatException>(() => SinkColumns.ParseBool(raw));

    [Fact]
    public void AutoEncodingFollowsGoBomThenUtf8ThenGb18030()
    {
        Assert.Equal(Encoding.UTF8, EncodingCatalog.ResolveAuto([0xEF, 0xBB, 0xBF, (byte)'a']));
        Assert.Equal(Encoding.Unicode, EncodingCatalog.ResolveAuto([0xFF, 0xFE, (byte)'a', 0x00]));
        Assert.Equal(Encoding.BigEndianUnicode, EncodingCatalog.ResolveAuto([0xFE, 0xFF, 0x00, (byte)'a']));
        Assert.Equal(Encoding.UTF8, EncodingCatalog.ResolveAuto("中文"u8));
        // 中 in GB18030; invalid as UTF-8, so auto must not decode it as UTF-8.
        Assert.Equal("gb18030", EncodingCatalog.ResolveAuto([0xD6, 0xD0]).WebName);
    }

    [Theory]
    [InlineData("2026-12-05T10:11:12Z")]
    [InlineData("2026-12-05T10:11:12+08:00")]
    [InlineData("2026-12-05 10:11:12")]
    [InlineData("2026-12-05T10:11:12")]
    public void TimestampAcceptsGoLayouts(string value) =>
        Assert.Equal(2026, SinkColumns.ParseGoTimestamp(value).Year);

    [Fact]
    public void DateAcceptsOnlyGoDateLayout()
    {
        Assert.Equal(new DateOnly(2026, 12, 5), SinkColumns.ParseGoDate("2026-12-05"));
        Assert.Throws<FormatException>(() => SinkColumns.ParseGoDate("12/05/2026"));
    }

    [Fact]
    public void HeaderCheckDefaultsToStrictAtProfileAndTransformBoundaries()
    {
        Assert.Equal("strict", new FileProfileDefinition("p", "profile", 1, "*.csv", "csv", ",",
            true, "utf-8", new Dictionary<string, object?>(), [], true,
            DateTimeOffset.UnixEpoch, DateTimeOffset.UnixEpoch).HeaderCheck);
        var source = new FileIdentity("source|data.csv|1|hash", "data.csv", 1,
            DateTimeOffset.UnixEpoch, "hash", "source");
        var record = new RecordEnvelope(new Dictionary<string, object?> { ["known"] = "1" },
            source, DateTimeOffset.UnixEpoch, ["known", "extra"]);
        var transform = new MappingTransform(new Dictionary<string, object?>
        {
            ["columns"] = new[] { new FileColumnDefinition("known", "known", "text") },
        });
        Assert.Throws<InvalidOperationException>(() => transform.Apply(record));
    }
}
