using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Gocordis.Platform;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.Host;
using Industrial.Plugins;
using Microsoft.Data.Sqlite;

namespace Industrial.Tests;

/// <summary>A FileProfile is only real if it changes parsed/mapped output.
/// This test uses a semicolon CSV, a mapped field, a required field and a
/// non-matching file, then inspects the persisted sink row.</summary>
public sealed class FileProfileRuntimeTests
{
    [Fact]
    public async Task FileProfileDrivesPatternParsingMappingAndValidation()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-file-profile-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var completedDate = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var sourceFile = $"{completedDate:yyyyMMdd}.csv";
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, sourceFile),
            "record_id;reading\n1;42\n2;\n");
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, "ignored.txt"), "record_id;reading\n9;99\n");
        var targetDb = Path.Combine(root, "target.db");
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "fp-target", ["name"] = "Target", ["type"] = "sqlite", ["provider"] = "local",
                ["config"] = new JsonObject { ["database"] = targetDb }, ["enabled"] = true,
            }));
            Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
            {
                ["id"] = "fp-semicolon", ["name"] = "Semicolon", ["fileNamePattern"] = "*.csv",
                ["format"] = "csv", ["delimiter"] = ";", ["hasHeader"] = true, ["encoding"] = "utf-8",
                ["mapping"] = new JsonObject { ["value"] = "reading" },
                ["required"] = new JsonArray("value"), ["enabled"] = true,
            }));

            var definition = new WorkflowDefinition(
                "fp-template", "File profile template", 1,
                [
                    new WorkflowNode("src", "industrial.filesystem.local",
                        new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
                    new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                    new WorkflowNode("map", "industrial.transform.mapping",
                        new Dictionary<string, object?> { ["mapping"] = new Dictionary<string, object?>() }, 200, 0),
                    new WorkflowNode("check", "industrial.transform.validate",
                        new Dictionary<string, object?> { ["required"] = Array.Empty<string>() }, 300, 0),
                    new WorkflowNode("store", "industrial.sink.sqlite",
                        new Dictionary<string, object?> { ["targetResourceId"] = "{{TargetResource}}" }, 400, 0),
                ],
                [
                    new WorkflowEdge("src", "files", "read", "input"),
                    new WorkflowEdge("read", "records", "map", "input"),
                    new WorkflowEdge("map", "output", "check", "input"),
                    new WorkflowEdge("check", "output", "store", "records"),
                ],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                ["{{SourceResource}}"], new Dictionary<string, object?>());
            Assert.True(await api.ExecuteAsync("industrial/save-workflow",
                JsonSerializer.SerializeToNode(definition)));
            Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
                new JsonObject { ["workflowId"] = "fp-template" }));
            Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                          "fp-binding,Profile binding,fp-machine,fp-template,1,fp-semicolon," +
                          "source-1,fp-target,manual,\n",
            }));
            Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
            {
                ["bindingId"] = "fp-binding", ["lookbackDays"] = 1,
            }));

            var collections = Assert.IsType<JsonArray>(api.Query("industrial/collections"));
            Assert.Contains(collections, row => row!["path"]!.GetValue<string>() == sourceFile);
            Assert.DoesNotContain(collections, row => row!["path"]!.GetValue<string>() == "ignored.txt");
            var deliveries = Assert.IsType<JsonArray>(api.Query("industrial/deliveries"));
            Assert.All(deliveries, row => Assert.True(
                row!["status"]!.GetValue<string>() == "Succeeded", row.ToJsonString()));

            await using var connection = new SqliteConnection($"Data Source={targetDb}");
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT COUNT(*) FROM records;";
            Assert.Equal(1L, Convert.ToInt64(await command.ExecuteScalarAsync()));
            command.CommandText = "SELECT \"value\" FROM \"records\" LIMIT 1;";
            Assert.Equal("42", Convert.ToString(await command.ExecuteScalarAsync()));
        }
        finally
        {
            try { Directory.Delete(root, true); } catch (IOException) { }
        }
    }

    [Fact]
    public Task SharedReaderBrokerRoutesLogExtension() =>
        AssertSharedReaderBrokerRoute(".log");

    [Fact]
    public Task SharedReaderBrokerRoutesTextExtension() =>
        AssertSharedReaderBrokerRoute(".txt");

    private async Task AssertSharedReaderBrokerRoute(string extension)
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-reader-route-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        try
        {
            var path = Path.Combine(root, $"shift{extension}");
            await File.WriteAllTextAsync(path, "record_id,reading\n1,42\n2,43\n");
            await using var runtime = CreateRuntime(root, root, out _);
            var reader = runtime.RequireCapability(IndustrialKeys.RecordReader);
            var file = new DiscoveredFile(FileIdentityFactory.Create(path, root, "source-1"),
                path, DateTimeOffset.UtcNow, "source-1");
            var records = new List<RecordEnvelope>();
            await foreach (var record in reader.ReadAsync(file)) records.Add(record);
            Assert.Equal(2, records.Count);
        }
        finally
        {
            try { Directory.Delete(root, true); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task LogFileProfileRunsThroughThePublishedWorkflowToTheTarget()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-log-profile-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var sourceName = $"{DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1):yyyyMMdd}.log";
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, sourceName),
            "record_id;reading\n1;42\n");
        var targetDb = Path.Combine(root, "target.db");
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "log-target", ["name"] = "Log target", ["type"] = "sqlite",
                ["provider"] = "local",
                ["config"] = new JsonObject { ["database"] = targetDb }, ["enabled"] = true,
            }));
            Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
            {
                ["id"] = "fp-log", ["name"] = "Log profile", ["fileNamePattern"] = "*.log",
                ["format"] = "csv", ["delimiter"] = ";", ["hasHeader"] = true,
                ["encoding"] = "utf-8", ["mapping"] = new JsonObject { ["value"] = "reading" },
                ["required"] = new JsonArray("value"), ["enabled"] = true,
            }));
            var definition = new WorkflowDefinition(
                "log-template", "Log template", 1,
                [
                    new WorkflowNode("src", "industrial.filesystem.local",
                        new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
                    new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                    new WorkflowNode("store", "industrial.sink.sqlite",
                        new Dictionary<string, object?> { ["targetResourceId"] = "{{TargetResource}}" }, 200, 0),
                ],
                [
                    new WorkflowEdge("src", "files", "read", "input"),
                    new WorkflowEdge("read", "records", "store", "records"),
                ],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                ["{{SourceResource}}"], new Dictionary<string, object?>());
            Assert.True(await api.ExecuteAsync("industrial/save-workflow",
                JsonSerializer.SerializeToNode(definition)));
            Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
                new JsonObject { ["workflowId"] = "log-template" }));
            Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                          "fp-log-binding,Log binding,log-machine,log-template,1,fp-log," +
                          "source-1,log-target,manual,\n",
            }));
            Assert.True(await api.ExecuteAsync("industrial/run-binding",
                new JsonObject { ["bindingId"] = "fp-log-binding", ["lookbackDays"] = 1 }));

            var collections = Assert.IsType<JsonArray>(api.Query("industrial/collections"));
            Assert.Contains(collections, row => row!["path"]!.GetValue<string>() == sourceName);
            await using var connection = new SqliteConnection($"Data Source={targetDb}");
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT \"reading\" FROM \"records\" LIMIT 1;";
            Assert.Equal("42", Convert.ToString(await command.ExecuteScalarAsync()));
        }
        finally
        {
            try { Directory.Delete(root, true); } catch (IOException) { }
        }
    }

    /// <summary>Two hosts each publish aaa and sinsyu logs under a yyyyMM
    /// directory. The profiles differ in delimiter and mapping, so routing the
    /// wrong profile would change or drop the persisted payload.</summary>
    [Fact]
    public async Task MonthlyLogDirectoriesRouteTwoDistinctFormatsPerHost()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-monthly-logs-{Guid.NewGuid():N}");
        var host1 = Path.Combine(root, "host1");
        var host2 = Path.Combine(root, "host2");
        var day = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var month = day.ToString("yyyyMM");
        var stamp = day.ToString("yyyyMMdd");
        foreach (var host in new[] { host1, host2 })
            Directory.CreateDirectory(Path.Combine(host, month));
        await File.WriteAllTextAsync(Path.Combine(host1, month, $"aaa_{stamp}.log"),
            "record_id;temperature\n1;41\n");
        await File.WriteAllTextAsync(Path.Combine(host1, month, $"sinsyu_{stamp}.log"),
            "record_id,humidity\n1,42\n");
        await File.WriteAllTextAsync(Path.Combine(host2, month, $"aaa_{stamp}.log"),
            "record_id;temperature\n2;43\n");
        await File.WriteAllTextAsync(Path.Combine(host2, month, $"sinsyu_{stamp}.log"),
            "record_id,humidity\n2,44\n");
        var targetDb = Path.Combine(root, "target.db");
        try
        {
            await using var runtime = CreateRuntime(root, host1, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "source-2", ["name"] = "Host 2", ["type"] = "filesystem.local",
                ["provider"] = "local", ["config"] = new JsonObject { ["root"] = host2 },
                ["enabled"] = true,
            }));
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "monthly-target", ["name"] = "Monthly target", ["type"] = "sqlite",
                ["provider"] = "local",
                ["config"] = new JsonObject
                {
                    ["database"] = targetDb, ["fileTable"] = "laser_files",
                }, ["enabled"] = true,
            }));
            Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
            {
                ["id"] = "fp-aaa", ["name"] = "AAA logs", ["fileNamePattern"] = "aaa_*.log",
                ["format"] = "csv", ["delimiter"] = ";", ["hasHeader"] = true,
                ["encoding"] = "utf-8", ["mapping"] = new JsonObject { ["value"] = "temperature" },
                ["required"] = new JsonArray("value"), ["enabled"] = true,
                ["directoryPattern"] = "yyyyMM", ["datePattern"] = "aaa_yyyyMMdd.log",
                ["table"] = "laser_aaa", ["businessGroup"] = "laser",
            }));
            Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
            {
                ["id"] = "fp-sinsyu", ["name"] = "Sinsyu logs",
                ["fileNamePattern"] = "sinsyu_*.log", ["format"] = "csv", ["delimiter"] = ",",
                ["hasHeader"] = true, ["encoding"] = "utf-8",
                ["mapping"] = new JsonObject { ["reading"] = "humidity" },
                ["required"] = new JsonArray("reading"), ["enabled"] = true,
                ["directoryPattern"] = "yyyyMM", ["datePattern"] = "sinsyu_yyyyMMdd.log",
                ["table"] = "laser_sinsyu", ["businessGroup"] = "laser",
            }));

            var definition = new WorkflowDefinition(
                "monthly-template", "Monthly template", 1,
                [
                    new WorkflowNode("src", "industrial.filesystem.local",
                        new Dictionary<string, object?> { ["resourceId"] = "{{SourceResource}}" }, 0, 0),
                    new WorkflowNode("read", "industrial.reader.csv",
                        new Dictionary<string, object?>(), 100, 0),
                    new WorkflowNode("map", "industrial.transform.mapping",
                        new Dictionary<string, object?>
                        {
                            ["mapping"] = new Dictionary<string, object?>(),
                        }, 200, 0),
                    new WorkflowNode("check", "industrial.transform.validate",
                        new Dictionary<string, object?>
                        {
                            ["required"] = Array.Empty<string>(),
                        }, 300, 0),
                    new WorkflowNode("store", "industrial.sink.sqlite",
                        new Dictionary<string, object?>
                        {
                            ["targetResourceId"] = "{{TargetResource}}",
                        }, 400, 0),
                ],
                [
                    new WorkflowEdge("src", "files", "read", "input"),
                    new WorkflowEdge("read", "records", "map", "input"),
                    new WorkflowEdge("map", "output", "check", "input"),
                    new WorkflowEdge("check", "output", "store", "records"),
                ],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                ["{{SourceResource}}"], new Dictionary<string, object?>());
            Assert.True(await api.ExecuteAsync("industrial/save-workflow",
                JsonSerializer.SerializeToNode(definition)));
            Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
                new JsonObject { ["workflowId"] = "monthly-template" }));
            Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron\n"
                          + "b-h1-aaa,H1 AAA,m1,monthly-template,1,fp-aaa,source-1,"
                          + "monthly-target,manual,\n"
                          + "b-h1-sinsyu,H1 Sinsyu,m1,monthly-template,1,fp-sinsyu,source-1,"
                          + "monthly-target,manual,\n"
                          + "b-h2-aaa,H2 AAA,m2,monthly-template,1,fp-aaa,source-2,"
                          + "monthly-target,manual,\n"
                          + "b-h2-sinsyu,H2 Sinsyu,m2,monthly-template,1,fp-sinsyu,source-2,"
                          + "monthly-target,manual,\n",
            }));
            foreach (var bindingId in new[]
                     { "b-h1-aaa", "b-h1-sinsyu", "b-h2-aaa", "b-h2-sinsyu" })
                Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
                {
                    ["bindingId"] = bindingId, ["lookbackDays"] = 1,
                }));

            var collections = Assert.IsType<JsonArray>(api.Query("industrial/collections"));
            Assert.Equal(4, collections.Count);
            foreach (var row in collections)
            {
                Assert.Equal(day, DateOnly.FromDateTime(
                    DateTimeOffset.Parse(row!["sourceDate"]!.GetValue<string>()).UtcDateTime));
                Assert.Contains(month, row!["path"]!.GetValue<string>(), StringComparison.Ordinal);
            }
            Assert.Contains(collections, row =>
                row!["sourceResourceId"]!.GetValue<string>() == "source-1" &&
                row["path"]!.GetValue<string>().EndsWith($"aaa_{stamp}.log", StringComparison.Ordinal));
            Assert.Contains(collections, row =>
                row!["sourceResourceId"]!.GetValue<string>() == "source-2" &&
                row["path"]!.GetValue<string>().EndsWith($"sinsyu_{stamp}.log", StringComparison.Ordinal));

            var deliveries = Assert.IsType<JsonArray>(api.Query("industrial/deliveries"));
            Assert.Equal(4, deliveries.Count(row =>
                row!["status"]!.GetValue<string>() == "Succeeded"));

            await using var connection = new SqliteConnection($"Data Source={targetDb}");
            await connection.OpenAsync();
            await using var aaa = connection.CreateCommand();
            aaa.CommandText = "SELECT \"value\" FROM \"laser_aaa\" ORDER BY \"value\";";
            var values = new List<string>();
            await using (var reader = await aaa.ExecuteReaderAsync())
                while (await reader.ReadAsync()) values.Add(reader.GetString(0));
            Assert.Equal(new[] { "41", "43" }, values);

            await using var sinsyu = connection.CreateCommand();
            sinsyu.CommandText = "SELECT \"reading\" FROM \"laser_sinsyu\" ORDER BY \"reading\";";
            var readings = new List<string>();
            await using (var reader = await sinsyu.ExecuteReaderAsync())
                while (await reader.ReadAsync()) readings.Add(reader.GetString(0));
            Assert.Equal(new[] { "42", "44" }, readings);

            // Go file_key skeleton: (file_key, row_number) plus mapped field.
            await using var columns = connection.CreateCommand();
            columns.CommandText = "PRAGMA table_info(\"laser_aaa\");";
            var names = new List<string>();
            await using (var reader = await columns.ExecuteReaderAsync())
                while (await reader.ReadAsync()) names.Add(reader.GetString(1));
            Assert.Equal(new[] { "file_key", "row_number", "value" }, names);
            Assert.DoesNotContain("PayloadJson", names);
            Assert.DoesNotContain("reading", names);

            await using var dataIndexes = connection.CreateCommand();
            dataIndexes.CommandText = "PRAGMA index_list(\"laser_aaa\");";
            var dataIndexNames = new List<string>();
            await using (var reader = await dataIndexes.ExecuteReaderAsync())
                while (await reader.ReadAsync()) dataIndexNames.Add(reader.GetString(1));
            Assert.Contains("IX_laser_aaa_fk", dataIndexNames);

            await using var files = connection.CreateCommand();
            files.CommandText = "SELECT file_key, records, header, name, path, business_group "
                                + "FROM \"laser_files\" ORDER BY name, path;";
            var fileRows = new List<(long Key, long Records, string Header, string Name, string Path, string Group)>();
            await using (var reader = await files.ExecuteReaderAsync())
                while (await reader.ReadAsync())
                    fileRows.Add((reader.GetInt64(0), reader.GetInt64(1), reader.GetString(2),
                        reader.GetString(3), reader.GetString(4), reader.GetString(5)));
            Assert.Equal(4, fileRows.Count);
            Assert.Equal(4, fileRows.Select(row => row.Key).Distinct().Count());
            Assert.All(fileRows, row => Assert.Equal(1, row.Records));
            Assert.All(fileRows, row => Assert.Equal("laser", row.Group));
            Assert.Contains(fileRows, row => row.Name == $"aaa_{stamp}.log"
                && row.Header == "record_id,temperature");
            Assert.Contains(fileRows, row => row.Name == $"sinsyu_{stamp}.log"
                && row.Header == "record_id,humidity");

            await using var fileIndexes = connection.CreateCommand();
            fileIndexes.CommandText = "PRAGMA index_list(\"laser_files\");";
            var fileIndexNames = new List<string>();
            await using (var reader = await fileIndexes.ExecuteReaderAsync())
                while (await reader.ReadAsync()) fileIndexNames.Add(reader.GetString(1));
            Assert.Contains("laser_files_file_key_uq", fileIndexNames);
            Assert.Contains("IX_laser_files_date", fileIndexNames);
            Assert.Contains("IX_laser_files_source", fileIndexNames);

            // file_key is the Go snowflake layout: 41-bit ms since 2026-01-01,
            // 16-bit node, 6-bit sequence.
            var nowMs = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds() - 1767225600000L;
            Assert.All(fileRows, row =>
            {
                Assert.True(row.Key > 0);
                Assert.InRange(row.Key >> 22, nowMs - 60_000, nowMs + 60_000);
            });
        }
        finally
        {
            try { Directory.Delete(root, true); } catch (IOException) { }
        }
    }

    private static Runtime CreateRuntime(string root, string sourceRoot, out ApiGateway api)
    {
        var runtime = new Runtime();
        var console = new ConsoleHost(runtime);
        var registry = new PluginRegistry(runtime);
        console.AttachRegistry(registry);
        registry.ExternalCapabilities.Add(UiContributionRegistry.Key);
        registry.ExternalCapabilities.Add(ApiGateway.Key);
        registry.ExternalCapabilities.Add(TimerKeys.Service);
        runtime.LoadAsync(new ConsoleCapabilitiesComponent(console)).GetAwaiter().GetResult();
        runtime.LoadAsync(new TimerExtensionComponent()).GetAwaiter().GetResult();
        IndustrialComponents.RegisterFactories(registry, new Dictionary<string, object?>
        {
            ["root"] = root, ["allowDevelopmentKey"] = "true", ["seedResource"] = "true",
            ["sourceRoot"] = sourceRoot, ["resourceId"] = "source-1",
            ["schedulerIntervalSeconds"] = "3600",
        });
        registry.ApplyAsync(IndustrialComponents.Types
            .Select(type => IndustrialComponents.Declaration(type)).ToArray())
            .GetAwaiter().GetResult();
        api = console.Api;
        return runtime;
    }
}
