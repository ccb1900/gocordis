using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;
using Industrial.TestSupport;

namespace Industrial.Unit.Tests;

/// <summary>Format variety is configured, not coded: arbitrary extensions,
/// headerless columns and work-order metadata all come from a FileProfile.</summary>
public sealed class ConfigDrivenFormatTests
{
    [Fact]
    public async Task CsvReaderSupportsHeaderlessLogWithColumnMapAndWorkOrderMetadata()
    {
        var root = Path.Combine(Path.GetTempPath(), "industrial-format-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        try
        {
            var path = Path.Combine(root, "shift.log");
            await File.WriteAllTextAsync(path,
                "export header\n# noise line\n2026-11-28T10:00:00Z|WO-8899|A1|42\n" +
                "2026-11-28T10:01:00Z|WO-8900|A2|43\n");
            var identity = FileIdentityFactory.Create(path, root, "log-source");
            var file = new DiscoveredFile(identity, path, DateTimeOffset.UtcNow, "log-source");
            var config = new Dictionary<string, object?>
            {
                ["delimiter"] = "|",
                ["hasHeaderRecord"] = false,
                ["skipLines"] = 1,
                ["commentPrefix"] = "#",
                ["columnMap"] = new Dictionary<string, string>
                {
                    ["record_id"] = "Column3", ["reading"] = "Column4",
                },
                ["contentMetadataRules"] = new[]
                {
                    new Dictionary<string, object?>
                    {
                        ["pattern"] = "(?<value>WO-\\d+)", ["key"] = "work_order", ["required"] = true,
                    },
                },
            };
            var reader = new CsvRecordReader(config);
            var records = new List<RecordEnvelope>();
            await foreach (var record in reader.ReadAsync(file)) records.Add(record);

            Assert.Equal(2, records.Count);
            Assert.Equal("A1", records[0].Values["record_id"]);
            Assert.Equal("42", records[0].Values["reading"]);
            Assert.Equal("WO-8899", records[0].Values["work_order"]);
            Assert.Equal("WO-8900", records[1].Values["work_order"]);
        }
        finally
        {
            TempFiles.DeleteDirectory(root);
        }
    }

    [Fact]
    public void ConfiguredExtensionsExtendTheReaderBrokerSet()
    {
        var profile = Profile("pattern", new FileReaderOptions(
            Extensions: [".log", ".txt", "log"]));
        var extensions = FileProfileDiscovery.ExtensionsFor(profile, () => [".csv"]);
        Assert.Contains(".log", extensions);
        Assert.Contains(".txt", extensions);
        Assert.Contains(".csv", extensions);
        Assert.Single(extensions, extension => extension == ".log");
    }

    [Fact]
    public async Task FileProfileRegistryRoundTripsReaderOptions()
    {
        var dbPath = Path.Combine(Path.GetTempPath(), $"industrial-profile-{Guid.NewGuid():N}.db");
        var registry = new FileProfileRegistry(() => IndustrialStore.Create(dbPath));
        var options = new FileReaderOptions(
            Extensions: [".log"],
            SkipLines: 2,
            CommentPrefix: "#",
            ColumnMap: new Dictionary<string, string> { ["record_id"] = "Column1" },
            ContentMetadataRules: [new MetadataRule("content", "WO-(?<value>\\d+)", "work_order")],
            Preamble: new FilePreambleOptions(
                true, 12, [":", "："],
                new Dictionary<string, string> { ["工单号"] = "work_order" },
                ["work_order"], false, @"^\[数据\]$"));
        var profile = Profile("log-profile", options);

        try
        {
            await registry.RegisterAsync(profile);
            var loaded = await registry.GetAsync(profile.Id);

            Assert.NotNull(loaded);
            Assert.Equal([".log"], loaded!.ReaderOptions!.Extensions);
            Assert.Equal(2, loaded.ReaderOptions.SkipLines);
            Assert.Equal("#", loaded.ReaderOptions.CommentPrefix);
            Assert.Equal("Column1", loaded.ReaderOptions.ColumnMap!["record_id"]);
            Assert.Equal("work_order", Assert.Single(loaded.ReaderOptions.ContentMetadataRules!).Key);
            var preamble = loaded.ReaderOptions.Preamble;
            Assert.NotNull(preamble);
            Assert.True(preamble!.Enabled);
            Assert.Equal(12, preamble.MaxLines);
            Assert.Equal([":", "："], preamble.Separators);
            Assert.Equal("work_order", preamble.KeyMap!["工单号"]);
            Assert.Equal(["work_order"], preamble.Required);
            Assert.False(preamble.KeepUnmapped);
            Assert.Equal(@"^\[数据\]$", preamble.EndPattern);
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }

    private static FileProfileDefinition Profile(string id, FileReaderOptions options) => new(
        id, id, 1, "*.*", "csv", ",", false, "utf-8",
        new Dictionary<string, object?>(), [], true,
        DateTimeOffset.UtcNow, DateTimeOffset.UtcNow,
        ReaderOptions: options);
}
