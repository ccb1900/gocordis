using System.Runtime.CompilerServices;
using Elsa.Extensions;
using Elsa.Workflows;
using Microsoft.Extensions.DependencyInjection;

namespace Industrial.Elsa;

/// <summary>Common behavior for persisted industrial activities. Each concrete
/// subclass is a distinct Elsa Activity type; the narrow executor bridge is the
/// only place where Cordis-owned data work is invoked.</summary>
public abstract class IndustrialNodeActivityBase : CodeActivity
{
    protected IndustrialNodeActivityBase(
        [CallerFilePath] string? source = null, [CallerLineNumber] int? line = null)
        : base(source, line) { }

    protected override ValueTask ExecuteAsync(ActivityExecutionContext context)
    {
        var executor = context.GetRequiredService<IIndustrialNodeExecutor>();
        var nodeId = context.Activity.Id;
        var instanceId = context.WorkflowExecutionContext.Properties.TryGetValue("industrial.instanceId", out var value)
            ? value?.ToString() ?? string.Empty
            : string.Empty;
        var nodeType = GetType().Name switch
        {
            nameof(ManualTriggerActivity) => "trigger",
            nameof(LocalFileSourceActivity) or nameof(UncFileSourceActivity) => "source",
            nameof(CsvReaderActivity) or nameof(ExcelReaderActivity) => "reader",
            nameof(MappingActivity) => "mapping",
            nameof(ValidationActivity) => "validate",
            nameof(ArchiveSinkActivity) => "archive",
            nameof(CustomNodeActivity) => "custom",
            _ => "sink",
        };
        return executor.ExecuteAsync(instanceId, nodeId, nodeType, nodeType, context.CancellationToken);
    }
}

public sealed class ManualTriggerActivity : IndustrialNodeActivityBase
{
    public ManualTriggerActivity() : this(null, null) { }
    public ManualTriggerActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
/// <summary>Generic activity for plug-in node types. Execution is handler-first:
/// the executor resolves the registered IIndustrialNodeHandler by node type; a
/// node type with neither handler nor built-in path fails loudly at run time.</summary>
public sealed class CustomNodeActivity : IndustrialNodeActivityBase
{
    public CustomNodeActivity() : this(null, null) { }
    public CustomNodeActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class LocalFileSourceActivity : IndustrialNodeActivityBase
{
    public LocalFileSourceActivity() : this(null, null) { }
    public LocalFileSourceActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class UncFileSourceActivity : IndustrialNodeActivityBase
{
    public UncFileSourceActivity() : this(null, null) { }
    public UncFileSourceActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class CsvReaderActivity : IndustrialNodeActivityBase
{
    public CsvReaderActivity() : this(null, null) { }
    public CsvReaderActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class ExcelReaderActivity : IndustrialNodeActivityBase
{
    public ExcelReaderActivity() : this(null, null) { }
    public ExcelReaderActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class MappingActivity : IndustrialNodeActivityBase
{
    public MappingActivity() : this(null, null) { }
    public MappingActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class ValidationActivity : IndustrialNodeActivityBase
{
    public ValidationActivity() : this(null, null) { }
    public ValidationActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class SqlServerSinkActivity : IndustrialNodeActivityBase
{
    public SqlServerSinkActivity() : this(null, null) { }
    public SqlServerSinkActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class SqliteSinkActivity : IndustrialNodeActivityBase
{
    public SqliteSinkActivity() : this(null, null) { }
    public SqliteSinkActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class ArchiveSinkActivity : IndustrialNodeActivityBase
{
    public ArchiveSinkActivity() : this(null, null) { }
    public ArchiveSinkActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class PostgreSqlSinkActivity : IndustrialNodeActivityBase
{
    public PostgreSqlSinkActivity() : this(null, null) { }
    public PostgreSqlSinkActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class MySqlSinkActivity : IndustrialNodeActivityBase
{
    public MySqlSinkActivity() : this(null, null) { }
    public MySqlSinkActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}
public sealed class OracleSinkActivity : IndustrialNodeActivityBase
{
    public OracleSinkActivity() : this(null, null) { }
    public OracleSinkActivity([CallerFilePath] string? source = null, [CallerLineNumber] int? line = null) : base(source, line) { }
}

/// <summary>Maps an industrial node type to its real Elsa Activity type. The
/// mapping is persisted at publish time, so a later plugin change cannot alter
/// the Activity shape of an already published workflow.</summary>
public static class IndustrialNodeActivityFactory
{
    private static readonly Dictionary<string, Type> ByNodeType = new(StringComparer.Ordinal)
    {
        ["industrial.trigger.manual"] = typeof(ManualTriggerActivity),
        ["industrial.filesystem.local"] = typeof(LocalFileSourceActivity),
        ["industrial.filesystem.unc"] = typeof(UncFileSourceActivity),
        ["industrial.filesystem.ftp"] = typeof(LocalFileSourceActivity),
        ["industrial.reader.csv"] = typeof(CsvReaderActivity),
        ["industrial.reader.excel"] = typeof(ExcelReaderActivity),
        ["industrial.transform.mapping"] = typeof(MappingActivity),
        ["industrial.transform.validate"] = typeof(ValidationActivity),
        ["industrial.sink.sqlserver"] = typeof(SqlServerSinkActivity),
        ["industrial.sink.sqlite"] = typeof(SqliteSinkActivity),
        ["industrial.sink.archive"] = typeof(ArchiveSinkActivity),
        ["industrial.sink.postgresql"] = typeof(PostgreSqlSinkActivity),
        ["industrial.sink.mysql"] = typeof(MySqlSinkActivity),
        ["industrial.sink.oracle"] = typeof(OracleSinkActivity),
        ["industrial.reader.json"] = typeof(CsvReaderActivity),
    };

    private static readonly Type[] ActivityTypes =
    [
        typeof(ManualTriggerActivity), typeof(LocalFileSourceActivity), typeof(UncFileSourceActivity),
        typeof(CsvReaderActivity), typeof(ExcelReaderActivity), typeof(MappingActivity),
        typeof(ValidationActivity), typeof(SqlServerSinkActivity), typeof(SqliteSinkActivity),
        typeof(ArchiveSinkActivity), typeof(PostgreSqlSinkActivity), typeof(MySqlSinkActivity),
        typeof(OracleSinkActivity), typeof(CustomNodeActivity),
    ];

    public static IReadOnlyList<Type> RegisteredActivityTypes => ActivityTypes;

    /// <summary>The persisted Activity name is the single execution key. A
    /// name that this host actually registers wins; an unknown/stale name falls
    /// back to node-type resolution so pre-persist graphs still load.</summary>
    private static Type? ResolveActivity(string? activityType) =>
        string.IsNullOrWhiteSpace(activityType)
            ? null
            : ActivityTypes.FirstOrDefault(type =>
                string.Equals(type.Name, activityType, StringComparison.Ordinal));

    // Single resolution chain for node type -> Elsa Activity, in priority
    // order: (1) the static built-in map (ByNodeType), (2) the declared node
    // category substring, (3) the generic CustomNodeActivity for plug-in
    // node types (dispatch is handler-first, so the registered
    // IIndustrialNodeHandler owns execution). NodeDescriptor.ActivityType is
    // NOT part of this chain on purpose: it names the industrial activity
    // family used by catalogs and UI, not the Elsa activity type.
    private static Type Resolve(string nodeType)
    {
        if (ByNodeType.TryGetValue(nodeType, out var type)) return type;
        // Test descriptors and future plugins may use a local node id. Map by
        // the declared node category so the published Activity is still real.
        if (nodeType.Contains("archive", StringComparison.OrdinalIgnoreCase)) return typeof(ArchiveSinkActivity);
        if (nodeType.Contains("mapping", StringComparison.OrdinalIgnoreCase)) return typeof(MappingActivity);
        if (nodeType.Contains("validate", StringComparison.OrdinalIgnoreCase)) return typeof(ValidationActivity);
        if (nodeType.Contains("sink", StringComparison.OrdinalIgnoreCase)) return typeof(SqliteSinkActivity);
        if (nodeType.Contains("source", StringComparison.OrdinalIgnoreCase)) return typeof(LocalFileSourceActivity);
        if (nodeType.Contains("reader", StringComparison.OrdinalIgnoreCase)) return typeof(CsvReaderActivity);
        if (nodeType.Contains("trigger", StringComparison.OrdinalIgnoreCase)) return typeof(ManualTriggerActivity);
        // Plug-in node types carry no built-in category: publish them on the
        // generic activity. Dispatch is handler-first, so the registered
        // IIndustrialNodeHandler owns execution; a catalog node with no
        // handler and no built-in path fails loudly at run time instead of
        // silently doing nothing.
        return typeof(CustomNodeActivity);
    }

    public static string ElsaActivityName(string nodeType) => Resolve(nodeType).Name;

    public static IndustrialNodeActivityBase Create(
        string nodeId, string nodeType, string activityType, string edgeSummary)
    {
        var type = ResolveActivity(activityType) ?? Resolve(nodeType);
        var activity = (IndustrialNodeActivityBase)Activator.CreateInstance(type)!;
        activity.Id = nodeId;
        // Name carries the persisted node type; the serializer round-trips it,
        // so resumed instances still know which capability to invoke.
        activity.Name = nodeType;
        return activity;
    }
}
