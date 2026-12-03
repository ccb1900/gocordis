using Gocordis.Desktop;

namespace Gocordis.Desktop.Tests;

public sealed class WindowsCommandLineTests
{
    [Theory]
    [InlineData(@"C:\Gocordis\Gocordis.Desktop.exe", @"C:\Gocordis\Gocordis.Desktop.exe")]
    [InlineData(@"C:\Program Files\Gocordis\Desktop.exe",
        @"""C:\Program Files\Gocordis\Desktop.exe""")]
    [InlineData(@"C:\apps\Gocordis\", @"C:\apps\Gocordis\")]
    [InlineData(@"C:\Program Files\Gocordis\",
        @"""C:\Program Files\Gocordis\\""")]
    [InlineData("say \"hi\"", "\"say \\\"hi\\\"\"")]
    [InlineData("", "\"\"")]
    public void QuoteMatchesWindowsCommandLineRules(string value, string expected)
    {
        Assert.Equal(expected, WindowsCommandLine.Quote(value));
    }

    [Fact]
    public void BuildQuotesExecutableAndEveryArgument()
    {
        var command = WindowsCommandLine.Build(
            @"C:\Program Files\Gocordis\Gocordis.Desktop.exe",
            [
                "--manifest", @"C:\Data Folder\gocordis.app.json",
                "--store", @"C:\Data Folder\plugins",
                "--autostart",
            ]);

        Assert.Equal(
            @"""C:\Program Files\Gocordis\Gocordis.Desktop.exe"" " +
            @"--manifest ""C:\Data Folder\gocordis.app.json"" " +
            @"--store ""C:\Data Folder\plugins"" --autostart",
            command);
    }
}
