using Industrial.Contracts;
using Industrial.Core;

namespace Industrial.Unit.Tests;

public sealed class MappingMetadataTests
{
    [Fact]
    public void TypedColumnsSupportAliasesOccurrenceAndStrictHeader()
    {
        var source = new FileIdentity("source|data.csv|1|hash", "data.csv", 1,
            DateTimeOffset.UnixEpoch, "hash", "source");
        var record = new RecordEnvelope(
            new Dictionary<string, object?>
            {
                ["reading"] = "41", ["reading__2"] = "42", ["temperature"] = "43",
            },
            source, DateTimeOffset.UtcNow, ["reading", "reading", "temperature"]);
        var transform = new MappingTransform(new Dictionary<string, object?>
        {
            ["columns"] = new[]
            {
                new FileColumnDefinition("first", "reading", "int"),
                new FileColumnDefinition("second", "reading", "int", Occurrence: 1),
                new FileColumnDefinition("temp", "temperature", "int", Aliases: ["temp"]),
            },
            ["headerCheck"] = "strict",
            ["dropUnmapped"] = true,
        });

        var mapped = transform.Apply(record);

        Assert.Equal("41", mapped.Values["first"]);
        Assert.Equal("42", mapped.Values["second"]);
        Assert.Equal("43", mapped.Values["temp"]);
    }

    [Fact]
    public void StrictHeaderRejectsUndeclaredColumns()
    {
        var source = new FileIdentity("source|data.csv|1|hash", "data.csv", 1,
            DateTimeOffset.UnixEpoch, "hash", "source");
        var record = new RecordEnvelope(
            new Dictionary<string, object?> { ["reading"] = "41" },
            source, DateTimeOffset.UtcNow, ["reading", "unexpected"]);
        var transform = new MappingTransform(new Dictionary<string, object?>
        {
            ["columns"] = new[] { new FileColumnDefinition("value", "reading", "int") },
            ["headerCheck"] = "strict",
        });

        Assert.Throws<InvalidOperationException>(() => transform.Apply(record));
    }

    [Fact]
    public void MetadataRuleReadsRelativePathRatherThanParsingTheKey()
    {
        // The key deliberately carries a misleading date; the identity's
        // RelativePath is the only path metadata should inspect.
        var source = new FileIdentity(
            "source-1|wrong/19990101.csv|42|hash", "correct/20260101.csv",
            42, DateTimeOffset.UnixEpoch, "hash", "source-1");
        var record = new RecordEnvelope(
            new Dictionary<string, object?> { ["record_id"] = "1" }, source, DateTimeOffset.UtcNow);
        var transform = new MappingTransform(new Dictionary<string, object?>
        {
            ["mapping"] = new Dictionary<string, string>(),
            ["metadataRules"] = new[]
            {
                new Dictionary<string, object?>
                {
                    ["from"] = "path", ["pattern"] = "(?<value>\\d{8})",
                    ["key"] = "businessDate", ["required"] = false,
                },
            },
        });

        var mapped = transform.Apply(record);

        Assert.Equal("20260101", mapped.Values["businessDate"]);
    }

    [Fact]
    public void MetadataRegexIsBoundedSoAnOperatorPatternCannotStallACollection()
    {
        var source = new FileIdentity(
            "source-1|data.csv|42|hash", new string('a', 40) + ".csv",
            42, DateTimeOffset.UnixEpoch, "hash", "source-1");
        var record = new RecordEnvelope(
            new Dictionary<string, object?>(), source, DateTimeOffset.UtcNow);
        var transform = new MappingTransform(new Dictionary<string, object?>
        {
            ["mapping"] = new Dictionary<string, string>(),
            ["metadataRules"] = new[]
            {
                new Dictionary<string, object?>
                {
                    ["from"] = "name", ["pattern"] = "(a+)+$",
                    ["key"] = "never", ["required"] = false,
                },
            },
        });

        var mapped = transform.Apply(record);

        Assert.False(mapped.Values.ContainsKey("never"));
    }
}
