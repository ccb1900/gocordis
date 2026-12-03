using Industrial.Contracts;

namespace Industrial.Core;

/// <summary>One configuration contract shared by every SQL sink. The designer
/// exposes these fields for all database targets; every sink must honour them.</summary>
public sealed record SinkWriteOptions(
    string WriteMode,
    string Table = "", string FileTable = "", string BusinessGroup = "",
    int FileKeyNode = -1,
    IReadOnlyDictionary<string, string>? ColumnTypes = null)
{
    public static SinkWriteOptions From(IReadOnlyDictionary<string, object?>? config)
    {
        var reader = new NodeConfigReader(config);
        var mode = reader.GetString("writeMode", "append").Trim().ToLowerInvariant();
        var table = reader.GetString("table", string.Empty).Trim();
        var fileTable = reader.GetString("fileTable", string.Empty).Trim();
        var businessGroup = reader.GetString("businessGroup", string.Empty).Trim();
        var fileKeyNode = reader.GetInt("fileKeyNode", -1);
        var columnTypes = reader.GetStringMap("columnTypes");
        if (fileKeyNode is < -1 or > 65535)
            throw new InvalidOperationException("fileKeyNode must be within 0..65535");
        return new SinkWriteOptions(
            mode is "append" or "upsert" or "replace" ? mode : "append",
            table,
            fileTable,
            businessGroup,
            fileKeyNode,
            columnTypes);
    }
}
