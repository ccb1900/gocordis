using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Builtin.WebConsole;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Gocordis.Platform;
using Industrial.Contracts;
using Industrial.Core;
using Industrial.Elsa;
using Industrial.TestSupport;
using Industrial.Plugins;
using Microsoft.Data.Sqlite;

namespace Industrial.Tests;

/// <summary>A FileProfile is only real if it changes parsed/mapped output.
/// This test uses a semicolon CSV, a mapped field, a required field and a
/// non-matching file, then inspects the persisted sink row.</summary>
public sealed class FileProfileRuntimeTests
{
    [Fact]
    public void ProfileMappingIsInsertedIntoCanonicalReaderSinkGraph()
    {
        var definition = new WorkflowDefinition(
            "canonical", "Canonical", 1,
            [
                new WorkflowNode("src", "industrial.filesystem.local", new Dictionary<string, object?>(), 0, 0),
                new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>(), 100, 0),
                new WorkflowNode("store", "industrial.sink.sqlite",
                    new Dictionary<string, object?>(), 200, 0),
            ],
            [
                new WorkflowEdge("src", "files", "read", "input"),
                new WorkflowEdge("read", "records", "store", "records"),
            ],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());
        var profile = new FileProfileDefinition(
            "profile", "Profile", 1, "*.csv", "csv", ",", true, "utf-8",
            new Dictionary<string, object?> { ["value"] = "reading" },
            ["value"], true, DateTimeOffset.UtcNow, DateTimeOffset.UtcNow,
            ReaderOptions: new FileReaderOptions(Preamble: new FilePreambleOptions(
                true, 8, [":", "："],
                new Dictionary<string, string> { ["工单号"] = "work_order" },
                ["work_order"])),
            TargetTable: "target", BusinessGroup: "biz", FileTable: "biz_files");

        var bound = WorkflowBinding.ApplyFileProfile(definition, profile);

        Assert.Contains(bound.Nodes, node => node.Type.Contains("mapping"));
        Assert.Contains(bound.Nodes, node => node.Type.Contains("validate"));
        Assert.Contains(bound.Nodes, node =>
            node.Type.Contains("sink") && node.Config["fileTable"] as string == "biz_files");
        Assert.Contains(bound.Edges, edge => edge.Source == "read" && edge.Target.Contains("mapping"));
        Assert.Contains(bound.Edges, edge => edge.Target == "store" && edge.Source == "profile-validation");
        var reader = Assert.Single(bound.Nodes, node => node.Type == "industrial.reader.csv");
        var preamble = Assert.IsType<Dictionary<string, object?>>(reader.Config["preamble"]);
        Assert.Equal(true, preamble["enabled"]);
        Assert.Equal(8, preamble["maxLines"]);
        Assert.Equal("work_order", Assert.IsAssignableFrom<IReadOnlyDictionary<string, string>>(
            preamble["keyMap"])["工单号"]);
    }

    [Fact]
    public void DisabledProfilePreambleClearsTemplateLevelConfig()
    {
        var template = new WorkflowDefinition(
            "preamble-authority", "Preamble authority", 1,
            [
                new WorkflowNode("read", "industrial.reader.csv", new Dictionary<string, object?>
                {
                    ["preamble"] = new Dictionary<string, object?>
                    {
                        ["enabled"] = true,
                        ["keyMap"] = new Dictionary<string, string> { ["工单号"] = "work_order" },
                    },
                }, 0, 0),
            ],
            [],
            new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
            [], new Dictionary<string, object?>());
        var profile = new FileProfileDefinition(
            "profile", "Profile", 1, "*.csv", "csv", ",", true, "utf-8",
            new Dictionary<string, object?>(), [], true,
            DateTimeOffset.UtcNow, DateTimeOffset.UtcNow,
            ReaderOptions: new FileReaderOptions());

        var bound = WorkflowBinding.ApplyFileProfile(template, profile);
        var reader = Assert.Single(bound.Nodes);
        var preamble = Assert.IsType<Dictionary<string, object?>>(reader.Config["preamble"]);
        // The profile carries no preamble; the template's enabled config must
        // not survive and silently keep parsing the block.
        Assert.Equal(false, preamble["enabled"]);

        // Neither side configures a preamble: do not add a synthetic key, so
        // the reader node's stage fingerprint stays stable.
        var bare = template with
        {
            WorkflowId = "preamble-bare",
            Nodes = [new WorkflowNode("read", "industrial.reader.csv",
                new Dictionary<string, object?>(), 0, 0)],
        };
        var bareBound = WorkflowBinding.ApplyFileProfile(bare, profile);
        Assert.False(Assert.Single(bareBound.Nodes).Config.ContainsKey("preamble"));
    }

    [Fact]
    public async Task FileProfileApiRoundTripsThePreambleWireShape()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-preamble-api-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        try
        {
            await using var runtime = CreateRuntime(root, root, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
            {
                ["id"] = "fp-preamble", ["name"] = "Preamble profile",
                ["fileNamePattern"] = "*.csv", ["format"] = "csv", ["delimiter"] = ",",
                ["hasHeader"] = true, ["encoding"] = "utf-8", ["enabled"] = true,
                ["reader"] = new JsonObject
                {
                    ["preamble"] = new JsonObject
                    {
                        ["enabled"] = true,
                        ["maxLines"] = 7,
                        ["separators"] = new JsonArray("：", ":"),
                        ["keyMap"] = new JsonObject { ["工单号"] = "work_order" },
                        ["required"] = new JsonArray("work_order"),
                        ["keepUnmapped"] = false,
                        ["endPattern"] = @"^\[数据\]$",
                    },
                },
            }));

            var profiles = Assert.IsType<JsonArray>(api.Query("industrial/file-profiles"));
            var row = Assert.Single(profiles, item =>
                item!["id"]!.GetValue<string>() == "fp-preamble");
            var preamble = row!["readerOptions"]!["preamble"]!;
            Assert.True(preamble["enabled"]!.GetValue<bool>());
            Assert.Equal(7, preamble["maxLines"]!.GetValue<int>());
            Assert.Equal("work_order", preamble["keyMap"]!["工单号"]!.GetValue<string>());
            Assert.False(preamble["keepUnmapped"]!.GetValue<bool>());
            Assert.Equal(@"^\[数据\]$", preamble["endPattern"]!.GetValue<string>());
            Assert.Equal(2, preamble["separators"]!.AsArray().Count);
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task DifferentBusinessesGetSeparateFileRegistriesOnOneTarget()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-business-files-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var day = DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1);
        var stamp = day.ToString("yyyyMMdd");
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, $"a_{stamp}.csv"),
            "record_id;reading\n1;42\n");
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, $"b_{stamp}.csv"),
            "record_id,reading\n1,43\n");
        var targetDb = Path.Combine(root, "target.db");
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "business-target", ["name"] = "Business target", ["type"] = "sqlite",
                ["provider"] = "local",
                ["config"] = new JsonObject { ["database"] = targetDb }, ["enabled"] = true,
            }));
            foreach (var profile in new[]
            {
                new { Id = "fp-business-a", Pattern = "a_*.csv", Delimiter = ";", Table = "a_records",
                    Group = "a", Files = "a_files", DatePattern = "a_yyyyMMdd.csv" },
                new { Id = "fp-business-b", Pattern = "b_*.csv", Delimiter = ",", Table = "b_records",
                    Group = "b", Files = "b_files", DatePattern = "b_yyyyMMdd.csv" },
            })
            {
                Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
                {
                    ["id"] = profile.Id, ["name"] = profile.Id, ["fileNamePattern"] = profile.Pattern,
                    ["format"] = "csv", ["delimiter"] = profile.Delimiter, ["hasHeader"] = true,
                    ["encoding"] = "utf-8", ["mapping"] = new JsonObject { ["value"] = "reading" },
                    ["required"] = new JsonArray("value"), ["enabled"] = true,
                    ["columns"] = new JsonArray(new JsonObject
                    {
                        ["target"] = "value", ["source"] = "reading",
                        ["type"] = "int", ["required"] = true,
                    }),
                    ["headerCheck"] = "strict",
                    ["datePattern"] = profile.DatePattern, ["table"] = profile.Table,
                    ["businessGroup"] = profile.Group, ["fileTable"] = profile.Files,
                }));
            }
            var definition = new WorkflowDefinition(
                "business-template", "Business template", 1,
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
                new JsonObject { ["workflowId"] = "business-template" }));
            Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                          "biz-a,Business A,biz-machine,business-template,1,fp-business-a," +
                          "source-1,business-target,manual,\n" +
                          "biz-b,Business B,biz-machine,business-template,1,fp-business-b," +
                          "source-1,business-target,manual,\n",
            }));
            foreach (var binding in new[] { "biz-a", "biz-b" })
                Assert.True(await api.ExecuteAsync("industrial/run-binding", new JsonObject
                {
                    ["bindingId"] = binding, ["lookbackDays"] = 1,
                }));
            var deliveries = Assert.IsType<JsonArray>(api.Query("industrial/deliveries"));
            Assert.Equal(2, deliveries.Count(row => row!["status"]!.GetValue<string>() == "Succeeded"));

            await using var connection = new SqliteConnection($"Data Source={targetDb};Pooling=False");
            await connection.OpenAsync();
            foreach (var expected in new[]
            {
                (Files: "a_files", Table: "a_records", Group: "a", Name: $"a_{stamp}.csv",
                    Header: "record_id,reading", Value: "42"),
                (Files: "b_files", Table: "b_records", Group: "b", Name: $"b_{stamp}.csv",
                    Header: "record_id,reading", Value: "43"),
            })
            {
                await using var registry = connection.CreateCommand();
                registry.CommandText = $"SELECT records, header, name, business_group FROM \"{expected.Files}\";";
                await using var reader = await registry.ExecuteReaderAsync();
                Assert.True(await reader.ReadAsync());
                Assert.Equal(1L, reader.GetInt64(0));
                Assert.Equal(expected.Header, reader.GetString(1));
                Assert.Equal(expected.Name, reader.GetString(2));
                Assert.Equal(expected.Group, reader.GetString(3));
                Assert.False(await reader.ReadAsync());
                await reader.DisposeAsync();

                await using var data = connection.CreateCommand();
                data.CommandText = $"PRAGMA table_info(\"{expected.Table}\");";
                var typed = false;
                await using (var columnInfo = await data.ExecuteReaderAsync())
                    while (await columnInfo.ReadAsync())
                        if (columnInfo.GetString(1) == "value" &&
                            string.Equals(columnInfo.GetString(2), "INTEGER", StringComparison.OrdinalIgnoreCase))
                            typed = true;
                Assert.True(typed, $"typed value column missing in {expected.Table}");
                await using var value = connection.CreateCommand();
                value.CommandText = $"SELECT \"value\" FROM \"{expected.Table}\" LIMIT 1;";
                Assert.Equal(expected.Value, Convert.ToString(await value.ExecuteScalarAsync()));
            }
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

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
            Assert.True(deliveries.Count > 0,
                $"no deliveries; collections={collections.ToJsonString()}; " +
                $"binding={api.Query("industrial/binding-status")?.ToJsonString()}; " +
                $"execution={api.Query("industrial/execution")?.ToJsonString()}");
            Assert.All(deliveries, row => Assert.True(
                row!["status"]!.GetValue<string>() == "Succeeded", row.ToJsonString()));

            await using var connection = new SqliteConnection($"Data Source={targetDb};Pooling=False");
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT COUNT(*) FROM records;";
            Assert.Equal(1L, Convert.ToInt64(await command.ExecuteScalarAsync()));
            command.CommandText = "SELECT \"value\" FROM \"records\" LIMIT 1;";
            Assert.Equal("42", Convert.ToString(await command.ExecuteScalarAsync()));
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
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
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task PreambleMetadataRunsThroughThePublishedWorkflowIntoTheTarget()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-preamble-workflow-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var sourceName = $"{DateOnly.FromDateTime(DateTime.UtcNow).AddDays(-1):yyyyMMdd}.csv";
        await File.WriteAllTextAsync(Path.Combine(sourceRoot, sourceName),
            "工单号：WO-E2E-1\n设备：CNC-01\n\nrecord_id,reading\n1,42\n");
        var targetDb = Path.Combine(root, "target.db");
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "preamble-target", ["name"] = "Preamble target", ["type"] = "sqlite",
                ["provider"] = "local",
                ["config"] = new JsonObject { ["database"] = targetDb }, ["enabled"] = true,
            }));
            Assert.True(await api.ExecuteAsync("industrial/save-file-profile", new JsonObject
            {
                ["id"] = "fp-preamble-e2e", ["name"] = "Preamble E2E",
                ["fileNamePattern"] = "*.csv", ["format"] = "csv", ["delimiter"] = ",",
                ["hasHeader"] = true, ["encoding"] = "utf-8", ["enabled"] = true,
                ["table"] = "records",
                ["columns"] = new JsonArray(
                    new JsonObject
                    {
                        ["target"] = "work_order", ["source"] = "work_order",
                        ["type"] = "text", ["required"] = true,
                    },
                    new JsonObject
                    {
                        ["target"] = "machine", ["source"] = "machine",
                        ["type"] = "text", ["required"] = true,
                    },
                    new JsonObject
                    {
                        ["target"] = "reading", ["source"] = "reading",
                        ["type"] = "int", ["required"] = true,
                    }),
                ["reader"] = new JsonObject
                {
                    ["preamble"] = new JsonObject
                    {
                        ["enabled"] = true,
                        ["keyMap"] = new JsonObject
                        {
                            ["工单号"] = "work_order",
                            ["设备"] = "machine",
                        },
                        ["required"] = new JsonArray("work_order"),
                    },
                },
            }));
            var definition = new WorkflowDefinition(
                "preamble-template", "Preamble template", 1,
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
                new JsonObject { ["workflowId"] = "preamble-template" }));
            Assert.True(await api.ExecuteAsync("industrial/import-bindings", new JsonObject
            {
                ["csv"] = "id,name,machineId,workflowId,workflowVersion,fileProfileId," +
                          "sourceResourceId,targetResourceIds,triggerKind,cron\n" +
                          "fp-preamble-binding,Preamble binding,preamble-machine," +
                          "preamble-template,1,fp-preamble-e2e,source-1,preamble-target,manual,\n",
            }));
            Assert.True(await api.ExecuteAsync("industrial/run-binding",
                new JsonObject { ["bindingId"] = "fp-preamble-binding", ["lookbackDays"] = 1 }));

            var deliveries = Assert.IsType<JsonArray>(api.Query("industrial/deliveries"));
            Assert.True(deliveries.Count > 0,
                $"no deliveries; binding={api.Query("industrial/binding-status")?.ToJsonString()}; " +
                $"execution={api.Query("industrial/execution")?.ToJsonString()}");
            Assert.All(deliveries, row => Assert.True(
                row!["status"]!.GetValue<string>() == "Succeeded", row.ToJsonString()));

            await using var connection = new SqliteConnection($"Data Source={targetDb};Pooling=False");
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText =
                "SELECT \"work_order\", \"machine\", \"reading\" FROM \"records\" LIMIT 1;";
            await using var reader = await command.ExecuteReaderAsync();
            Assert.True(await reader.ReadAsync());
            Assert.Equal("WO-E2E-1", reader.GetString(0));
            Assert.Equal("CNC-01", reader.GetString(1));
            Assert.Equal(42L, reader.GetInt64(2));
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }

    [Fact]
    public async Task TriggerNodeOrdersTheGraphWithoutOwningDataWork()
    {
        var root = Path.Combine(Path.GetTempPath(),
            $"industrial-trigger-graph-{Guid.NewGuid():N}");
        var sourceRoot = Path.Combine(root, "source");
        Directory.CreateDirectory(sourceRoot);
        var stamp = DateOnly.FromDateTime(DateTime.UtcNow).ToString("yyyyMMdd");
        var file = Path.Combine(sourceRoot, $"{stamp}.csv");
        await File.WriteAllTextAsync(file, "record_id,reading\n1,42\n");
        File.SetLastWriteTimeUtc(file, DateTimeOffset.UtcNow.AddHours(-1).UtcDateTime);
        var targetDb = Path.Combine(root, "target.db");
        try
        {
            await using var runtime = CreateRuntime(root, sourceRoot, out var api);
            Assert.True(await api.ExecuteAsync("industrial/save-resource", new JsonObject
            {
                ["id"] = "trigger-target", ["name"] = "Trigger target", ["type"] = "sqlite",
                ["provider"] = "local",
                ["config"] = new JsonObject { ["database"] = targetDb }, ["enabled"] = true,
            }));
            var definition = new WorkflowDefinition(
                "trigger-graph", "Trigger graph", 1,
                [
                    new WorkflowNode("trigger", "industrial.trigger.manual",
                        new Dictionary<string, object?>(), 0, 0),
                    new WorkflowNode("src", "industrial.filesystem.local",
                        new Dictionary<string, object?> { ["resourceId"] = "source-1" }, 100, 0),
                    new WorkflowNode("read", "industrial.reader.csv",
                        new Dictionary<string, object?>(), 200, 0),
                    new WorkflowNode("store", "industrial.sink.sqlite",
                        new Dictionary<string, object?> { ["targetResourceId"] = "trigger-target" }, 300, 0),
                ],
                [
                    new WorkflowEdge("trigger", "control", "src", "control"),
                    new WorkflowEdge("src", "files", "read", "input"),
                    new WorkflowEdge("read", "records", "store", "records"),
                ],
                new TriggerDefinition("manual", null, null, new Dictionary<string, object?>()),
                ["source-1", "trigger-target"], new Dictionary<string, object?>());
            Assert.True(await api.ExecuteAsync("industrial/save-workflow",
                JsonSerializer.SerializeToNode(definition)));
            Assert.True(await api.ExecuteAsync("industrial/publish-workflow",
                new JsonObject { ["workflowId"] = "trigger-graph" }));
            Assert.True(await api.ExecuteAsync("industrial/run-workflow", new JsonObject
            {
                ["workflowId"] = "trigger-graph", ["resourceId"] = "source-1",
            }));

            var deliveries = Assert.IsType<JsonArray>(api.Query("industrial/deliveries"));
            Assert.True(deliveries.Count > 0,
                $"no deliveries; execution={api.Query("industrial/execution")?.ToJsonString()}");
            Assert.All(deliveries, row => Assert.True(
                row!["status"]!.GetValue<string>() == "Succeeded", row.ToJsonString()));
            await using var connection = new SqliteConnection($"Data Source={targetDb};Pooling=False");
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT \"reading\" FROM \"records\" LIMIT 1;";
            Assert.Equal(42L, Convert.ToInt64(await command.ExecuteScalarAsync()));
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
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
            var deliveries = Assert.IsType<JsonArray>(api.Query("industrial/deliveries"));
            Assert.True(deliveries.Count > 0,
                $"no deliveries; collections={collections.ToJsonString()}; " +
                $"binding={api.Query("industrial/binding-status")?.ToJsonString()}; " +
                $"execution={api.Query("industrial/execution")?.ToJsonString()}");
            Assert.All(deliveries, row => Assert.True(
                row!["status"]!.GetValue<string>() == "Succeeded", row.ToJsonString()));
            await using var connection = new SqliteConnection($"Data Source={targetDb};Pooling=False");
            await connection.OpenAsync();
            await using var command = connection.CreateCommand();
            command.CommandText = "SELECT \"value\" FROM \"records\" LIMIT 1;";
            Assert.Equal("42", Convert.ToString(await command.ExecuteScalarAsync()));
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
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

            // Post-collection verification is automatic and compares the file
            // matrix, the parsed ledger count and the sink rows. A real run
            // must produce an OK verdict, not a skipped placeholder.
            var checks = Assert.IsType<JsonArray>(api.Query("industrial/file-checks"));
            Assert.Equal(collections.Count, checks.Count);
            Assert.All(checks, row =>
            {
                Assert.Equal("OK", row!["status"]!.GetValue<string>());
                Assert.Equal(1, row["fileRows"]!.GetValue<long>());
                Assert.Equal(1, row["parsedRows"]!.GetValue<long>());
                Assert.Equal(1, row["databaseRows"]!.GetValue<long>());
                Assert.Equal(2, row["fileColumns"]!.GetValue<int>());
                Assert.Equal(2, row["storedColumns"]!.GetValue<int>());
            });

            await using var connection = new SqliteConnection($"Data Source={targetDb};Pooling=False");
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

            // A repaired/disagreeing target must surface as evidence on the
            // same run without changing its recorded outcome. Delete one stored
            // row and re-run the operator verification path.
            var details = Assert.IsType<JsonArray>(api.Query("industrial/file-details"));
            var targetFile = Assert.Single(details, row =>
                row!["path"]!.GetValue<string>().EndsWith($"aaa_{stamp}.log", StringComparison.Ordinal) &&
                row["sourceResourceId"]!.GetValue<string>() == "source-1");
            await using (var delete = connection.CreateCommand())
            {
                delete.CommandText = "DELETE FROM laser_aaa WHERE file_key = "
                                     + "(SELECT file_key FROM laser_files WHERE name=@name AND path=@path);";
                delete.Parameters.AddWithValue("@name", $"aaa_{stamp}.log");
                delete.Parameters.AddWithValue("@path", targetFile!["path"]!.GetValue<string>());
                Assert.Equal(1, await delete.ExecuteNonQueryAsync());
            }
            Assert.True(await api.ExecuteAsync("industrial/verify-run", new JsonObject
            {
                ["runId"] = targetFile!["runId"]!.GetValue<string>(),
            }));
            details = Assert.IsType<JsonArray>(api.Query("industrial/file-details"));
            var mismatched = Assert.Single(details, row =>
                row!["id"]!.GetValue<string>() == targetFile["id"]!.GetValue<string>());
            var mismatchCheck = Assert.Single(mismatched!["checks"]!.AsArray());
            Assert.Equal("Mismatch", mismatchCheck!["status"]!.GetValue<string>());
            Assert.Equal(1, mismatchCheck["fileRows"]!.GetValue<long>());
            Assert.Equal(0, mismatchCheck["databaseRows"]!.GetValue<long>());
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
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
