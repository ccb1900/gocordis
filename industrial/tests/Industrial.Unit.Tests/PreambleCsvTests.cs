using System.Globalization;
using System.Text.Json;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.TestSupport;

namespace Industrial.Unit.Tests;

/// <summary>A CSV may carry a key-value block before the table (工单号/设备/
/// 班次). These tests pin the two invariants that matter in the field: the
/// block never swallows the first table line, and its values reach every
/// record like any other field.</summary>
public sealed class PreambleCsvTests
{
    [Fact]
    public async Task ChineseColonPreambleFeedsEveryRecordAndBusinessTime()
    {
        var config = Config(
            keyMap: new Dictionary<string, string>
            {
                ["工单号"] = "work_order",
                ["设备"] = "machine",
                ["采集时间"] = "acquired_at",
            },
            required: ["work_order"]);
        config["recordTimeColumn"] = "acquired_at";

        var (records, reader) = await ReadAsync(
            "工单号：WO-001\n设备：CNC-01\n采集时间：2026-12-03T07:00:00+08:00\n\n" +
            "时间,温度\n08:00,23.5\n08:01,23.6\n", config);

        Assert.Equal(2, records.Count);
        Assert.All(records, record =>
        {
            Assert.Equal("WO-001", record.Values["work_order"]);
            Assert.Equal("CNC-01", record.Values["machine"]);
        });
        Assert.Equal("08:00", records[0].Values["时间"]);
        Assert.Equal(
            DateTimeOffset.Parse("2026-12-03T07:00:00+08:00", CultureInfo.InvariantCulture).ToString("O"),
            records[0].Values["record_time"]);
        Assert.Equal(["时间", "温度"], reader.Columns);
        Assert.Empty(reader.MissingPreambleKeys);
        Assert.Equal("WO-001", reader.PreambleValues["work_order"]);
    }

    [Fact]
    public async Task PreambleWithoutBlankLineStopsAtTheHeader()
    {
        var (records, reader) = await ReadAsync(
            "工单号: WO-002\n时间,温度\n08:00,1\n",
            Config(keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" }));

        var record = Assert.Single(records);
        Assert.Equal("WO-002", record.Values["work_order"]);
        Assert.Equal(["时间", "温度"], reader.Columns);
        Assert.Equal("08:00", record.Values["时间"]);
    }

    [Fact]
    public async Task EqualsAndTabSeparatorsAreSupported()
    {
        var (records, _) = await ReadAsync(
            "WO=WO-003\n设备\tCNC-03\n\nvalue\n1\n",
            Config(keyMap: new Dictionary<string, string>
            {
                ["WO"] = "work_order",
                ["设备"] = "machine",
            }));

        var record = Assert.Single(records);
        Assert.Equal("WO-003", record.Values["work_order"]);
        Assert.Equal("CNC-03", record.Values["machine"]);
    }

    [Fact]
    public async Task OnlyTheFirstSeparatorSplitsSoPathsAndColonsSurvive()
    {
        var (records, _) = await ReadAsync(
            "path: C:\\data\\2026-12-03.csv\n备注: 含: 冒号\n\nvalue\n1\n", Config());

        var record = Assert.Single(records);
        Assert.Equal(@"C:\data\2026-12-03.csv", record.Values["path"]);
        Assert.Equal("含: 冒号", record.Values["备注"]);
    }

    [Fact]
    public async Task CommentPrefixedPreambleIsReadAndThenRemoved()
    {
        var config = Config(keyMap: new Dictionary<string, string>
        {
            ["工单号"] = "work_order",
            ["设备"] = "machine",
        });
        config["commentPrefix"] = "#";

        var (records, _) = await ReadAsync(
            "# 工单号: WO-005\n# 设备: CNC-05\nvalue\n1\n", config);

        var record = Assert.Single(records);
        Assert.Equal("WO-005", record.Values["work_order"]);
        Assert.Equal("CNC-05", record.Values["machine"]);
    }

    [Fact]
    public async Task HeaderlessTableKeepsItsFirstDataRow()
    {
        var config = Config(keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });
        config["hasHeaderRecord"] = false;
        config["recordIdColumn"] = "Column1";

        var (records, _) = await ReadAsync(
            "工单号: WO-006\n1,42,2026-12-03T01:00:00Z\n", config);

        var record = Assert.Single(records);
        Assert.Equal("WO-006", record.Values["work_order"]);
        Assert.Equal("1", record.Values["Column1"]);
        Assert.Equal("1", record.Values["record_id"]);
    }

    [Fact]
    public async Task MissingRequiredKeyWarnsButDoesNotDropTheFile()
    {
        var (records, reader) = await ReadAsync(
            "设备: CNC-007\n\nvalue\n1\n",
            Config(required: ["work_order"]));

        Assert.Single(records);
        Assert.Equal(["work_order"], reader.MissingPreambleKeys);
        Assert.True(reader.Warnings >= 1);
    }

    [Fact]
    public async Task EndPatternConsumesTheSectionMarker()
    {
        var (records, reader) = await ReadAsync(
            "工单号: WO-008\n[数据]\nv\n1\n",
            Config(
                keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" },
                endPattern: @"^\[数据\]$"));

        var record = Assert.Single(records);
        Assert.Equal("WO-008", record.Values["work_order"]);
        Assert.Equal(["v"], reader.Columns);
    }

    [Fact]
    public async Task TableColumnOverridesASameNamedPreambleKey()
    {
        var (records, _) = await ReadAsync(
            "work_order: PRE-009\nwork_order\nROW-009\n", Config());

        var record = Assert.Single(records);
        Assert.Equal("ROW-009", record.Values["work_order"]);
    }

    [Fact]
    public async Task CommaPreambleStillWorksWhenCommaIsNotTheCsvDelimiter()
    {
        var config = Config(
            separators: [",", ":", "：", "=", "\t"],
            keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });
        config["delimiter"] = ";";

        var (records, reader) = await ReadAsync(
            "工单号,WO-011\n时间;温度\n08:00;1\n", config);

        var record = Assert.Single(records);
        Assert.Equal("WO-011", record.Values["work_order"]);
        Assert.Equal(["时间", "温度"], reader.Columns);
    }

    [Fact]
    public async Task MappedKeyDoesNotConsumeACommaDelimitedTableHeader()
    {
        // The header's first column is also a mapped preamble key. When comma
        // is the CSV delimiter it must never act as a preamble separator.
        var config = Config(
            keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });

        var (records, reader) = await ReadAsync(
            "工单号,温度\n甲,23.5\n乙,23.6\n", config);

        Assert.Equal(2, records.Count);
        Assert.Equal(["工单号", "温度"], reader.Columns);
        Assert.Equal("甲", records[0].Values["工单号"]);
        Assert.Equal("23.5", records[0].Values["温度"]);
        Assert.False(records[0].Values.ContainsKey("work_order"));
    }

    [Fact]
    public async Task MappedKeyDoesNotConsumeAColonDelimitedTableHeader()
    {
        var config = Config(
            keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });
        config["delimiter"] = ":";

        var (records, reader) = await ReadAsync(
            "工单号:温度\n甲:23.5\n乙:23.6\n", config);

        Assert.Equal(2, records.Count);
        Assert.Equal(["工单号", "温度"], reader.Columns);
        Assert.Equal("甲", records[0].Values["工单号"]);
        Assert.Equal("23.5", records[0].Values["温度"]);
        Assert.False(records[0].Values.ContainsKey("work_order"));
    }

    [Fact]
    public async Task UnmappedKeysAreDroppedWhenConfigured()
    {
        var (records, _) = await ReadAsync(
            "工单号: WO-012\n设备: CNC-012\n\nv\n1\n",
            Config(
                keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" },
                keepUnmapped: false));

        var record = Assert.Single(records);
        Assert.Equal("WO-012", record.Values["work_order"]);
        Assert.False(record.Values.ContainsKey("设备"));
    }

    [Fact]
    public async Task JsonElementConfigurationUsesTheSameParser()
    {
        using var document = JsonDocument.Parse(
            """{"enabled":true,"separators":[":"],"keyMap":{"工单号":"work_order"}}""");
        var config = new Dictionary<string, object?>
        {
            ["preamble"] = document.RootElement.Clone(),
        };

        var (records, _) = await ReadAsync(
            "工单号: WO-013\nv\n1\n", config);

        Assert.Equal("WO-013", Assert.Single(records).Values["work_order"]);
    }

    [Fact]
    public async Task ShapeScannerMeasuresTheTableNotThePreamble()
    {
        var root = Path.Combine(Path.GetTempPath(),
            "industrial-preamble-shape-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        try
        {
            var path = Path.Combine(root, "20261203.csv");
            await File.WriteAllTextAsync(path,
                "工单号: WO-014\n\n时间,温度\n08:00,1\n08:01,2\n");
            var configuration = Config(
                keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });

            var shape = await CsvFileShapeScanner.ScanAsync(path, configuration);

            Assert.Equal(2, shape.Rows);
            Assert.Equal(2, shape.Columns);
            Assert.Equal(["时间", "温度"], shape.Header);
            Assert.Equal(0, shape.RaggedRows);
        }
        finally
        {
            TempFiles.DeleteDirectory(root);
        }
    }

    [Fact]
    public async Task TabDelimitedCsvDoesNotConsumeItsHeaderAsPreamble()
    {
        var config = Config(
            keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });
        config["delimiter"] = "\t";

        var (records, reader) = await ReadAsync(
            "工单号: WO-020\n时间\t温度\n08:00\t23.5\n08:01\t23.6\n", config);

        Assert.Equal(2, records.Count);
        Assert.Equal(["时间", "温度"], reader.Columns);
        Assert.Equal("08:00", records[0].Values["时间"]);
        Assert.Equal("23.5", records[0].Values["温度"]);
        Assert.Equal("WO-020", records[0].Values["work_order"]);
    }

    [Fact]
    public async Task ColonDelimitedCsvDoesNotConsumeItsHeaderAsPreamble()
    {
        // Default separators include ":"; the CSV delimiter is also ":". The
        // preamble line uses "=", the table header must survive untouched.
        var config = Config(
            keyMap: new Dictionary<string, string> { ["工单号"] = "work_order" });
        config["delimiter"] = ":";

        var (records, reader) = await ReadAsync(
            "工单号=WO-021\n时间:温度\n甲:23.5\n乙:23.6\n", config);

        Assert.Equal(2, records.Count);
        Assert.Equal(["时间", "温度"], reader.Columns);
        Assert.Equal("甲", records[0].Values["时间"]);
        Assert.Equal("23.5", records[0].Values["温度"]);
    }

    private static Dictionary<string, object?> Config(
        int maxLines = 20,
        string[]? separators = null,
        Dictionary<string, string>? keyMap = null,
        string[]? required = null,
        bool keepUnmapped = true,
        string? endPattern = null) => new()
    {
        ["preamble"] = new FilePreambleOptions(true, maxLines, separators,
            keyMap, required, keepUnmapped, endPattern),
    };

    private static async Task<(List<RecordEnvelope> Records, CsvRecordReader Reader)> ReadAsync(
        string content, Dictionary<string, object?> config)
    {
        var root = Path.Combine(Path.GetTempPath(),
            "industrial-preamble-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(root);
        try
        {
            var path = Path.Combine(root, "20261203.csv");
            await File.WriteAllTextAsync(path, content);
            var identity = FileIdentityFactory.Create(path, root, "source-1");
            var file = new DiscoveredFile(identity, path, DateTimeOffset.UtcNow, "source-1");
            var reader = new CsvRecordReader(config);
            var records = new List<RecordEnvelope>();
            await foreach (var record in reader.ReadAsync(file)) records.Add(record);
            return (records, reader);
        }
        finally
        {
            TempFiles.DeleteDirectory(root);
        }
    }
}
