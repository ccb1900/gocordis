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
}
