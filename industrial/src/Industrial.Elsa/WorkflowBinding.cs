using System.Collections.Concurrent;
using System.Diagnostics;
using System.Globalization;
using System.Runtime.CompilerServices;
using System.Runtime.ExceptionServices;
using System.Threading.Channels;
using System.Security.Cryptography;
using System.Text;
using Elsa.Extensions;
using System.Text.Json;
using System.Text.Json.Nodes;
using Gocordis.Core;
using Gocordis.Extensions;
using Gocordis.Plugins;
using Cronos;
using Elsa.Workflows;
using Elsa.Workflows.Activities;
using Elsa.Workflows.Activities.Flowchart.Activities;
using Elsa.Workflows.Activities.Flowchart.Attributes;
using Elsa.Workflows.Activities.Flowchart.Models;
using Elsa.Workflows.Management;
using Elsa.Workflows.Models;
using Elsa.Persistence.EFCore.Extensions;
using Elsa.Persistence.EFCore.Modules.Management;
using Elsa.Persistence.EFCore.Modules.Runtime;
using Industrial.Contracts;
using Industrial.Core;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.FileSystemGlobbing;

namespace Industrial.Elsa;

/// <summary>Substitutes template parameters in a published immutable snapshot.
/// The published version is never mutated; bindings only supply runtime values.
/// </summary>
public static class WorkflowBinding
{
    /// <summary>Apply a reusable FileProfile to the immutable bound snapshot.
    /// It only writes config keys the existing readers/transforms already
    /// understand; no second parsing or mapping engine is introduced.
    /// </summary>
    public static WorkflowDefinition ApplyFileProfile(
        WorkflowDefinition definition, FileProfileDefinition? profile)
    {
        if (profile is null) return definition;
        var staged = EnsureProfileStages(definition, profile);
        return staged with
        {
            Nodes = staged.Nodes.Select(node => ApplyToFile(node, profile)).ToArray(),
        };
    }

    /// <summary>A FileProfile is authoritative for profile-bound runs. Older
    /// templates (notably the quick wizard) may not contain mapping/validate
    /// nodes; insert them once, before the sink fan-out, instead of silently
    /// ignoring the profile. Non-canonical graphs get an actionable error so
    /// the operator adds the nodes explicitly rather than losing columns.</summary>
    private static WorkflowDefinition EnsureProfileStages(
        WorkflowDefinition definition, FileProfileDefinition profile)
    {
        var needsMapping = profile.Mapping.Count > 0;
        var needsValidation = profile.RequiredFields.Count > 0;
        if (!needsMapping && !needsValidation) return definition;
        var mappings = definition.Nodes.Where(node =>
            IndustrialNodeKinds.IsMapping(node.Type)).ToArray();
        var validations = definition.Nodes.Where(node =>
            IndustrialNodeKinds.IsValidation(node.Type)).ToArray();
        if (mappings.Length + validations.Length > 0)
        {
            if (mappings.Length == 1 && (validations.Length == 1 || !needsValidation))
                return definition;
            throw new InvalidOperationException(
                "profile mapping/required needs exactly one mapping node and one validation node; " +
                "add the missing transform in the designer or use the quick wizard");
        }

        var readers = definition.Nodes.Where(node =>
            IndustrialNodeKinds.IsReader(node.Type)).ToArray();
        // Custom node handlers own their own parsing/mapping; the FileProfile
        // profile stages only apply to the standard reader contract.
        if (readers.Length == 0) return definition;
        if (readers.Length != 1)
            throw new InvalidOperationException(
                "profile mapping/required requires exactly one reader node in the workflow");
        var reader = readers[0];
        var sinks = definition.Nodes.Where(node =>
            IndustrialNodeKinds.IsSink(node.Type) &&
            !IndustrialNodeKinds.IsArchive(node.Type)).ToArray();
        if (sinks.Length == 0)
            throw new InvalidOperationException("profile mapping/required requires at least one sink node");
        var direct = definition.Edges
            .Where(edge => edge.Source == reader.Id && sinks.Any(sink => sink.Id == edge.Target))
            .ToArray();
        if (direct.Length != sinks.Length)
            throw new InvalidOperationException(
                "profile mapping/required can only be inserted into a reader→sink chain; " +
                "add mapping/validation nodes in the designer for this graph");

        var nodes = definition.Nodes.ToList();
        var edges = definition.Edges.Where(edge => !direct.Contains(edge)).ToList();
        var used = definition.Nodes.Select(node => node.Id).ToHashSet(StringComparer.Ordinal);
        string Unique(string baseId)
        {
            var id = baseId;
            var suffix = 1;
            while (!used.Add(id)) id = $"{baseId}-{suffix++}";
            return id;
        }
        var sourceId = reader.Id;
        var sourcePort = "records";
        if (needsMapping)
        {
            var id = Unique("profile-mapping");
            nodes.Add(new WorkflowNode(id, "industrial.transform.mapping",
                new Dictionary<string, object?>(), reader.X + 140, reader.Y));
            edges.Add(new WorkflowEdge(reader.Id, "records", id, "input"));
            sourceId = id;
            sourcePort = "output";
        }
        if (needsValidation)
        {
            var id = Unique("profile-validation");
            nodes.Add(new WorkflowNode(id, "industrial.transform.validate",
                new Dictionary<string, object?>(), reader.X + 280, reader.Y));
            edges.Add(new WorkflowEdge(sourceId, sourcePort, id, "input"));
            sourceId = id;
            sourcePort = "output";
        }
        foreach (var edge in direct)
            edges.Add(new WorkflowEdge(sourceId, sourcePort, edge.Target, edge.TargetPort));
        return definition with { Nodes = nodes.ToArray(), Edges = edges.ToArray() };
    }

    private static WorkflowNode ApplyToFile(WorkflowNode node, FileProfileDefinition profile)
    {
        var type = node.Type;
        var config = new Dictionary<string, object?>(node.Config, StringComparer.Ordinal);
        if (IndustrialNodeKinds.IsSource(type))
        {
            config["fileNamePattern"] = profile.FileNamePattern;
            config["format"] = profile.Format;
        }
        if (IndustrialNodeKinds.IsReader(type))
        {
            config["delimiter"] = profile.Delimiter;
            config["hasHeaderRecord"] = profile.HasHeader;
            config["encoding"] = profile.Encoding;
            config["format"] = profile.Format;
            config["skipLines"] = profile.ReaderOptions?.SkipLines ?? 0;
            config["commentPrefix"] = profile.ReaderOptions?.CommentPrefix ?? string.Empty;
            config["columnMap"] = profile.ReaderOptions?.ColumnMap?.ToDictionary(
                pair => pair.Key, pair => pair.Value, StringComparer.OrdinalIgnoreCase)
                ?? new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase);
            config["contentMetadataRules"] = (profile.ReaderOptions?.ContentMetadataRules ?? [])
                .Where(rule => string.Equals(rule.From, "content", StringComparison.OrdinalIgnoreCase))
                .Select(rule => new Dictionary<string, object?>
                {
                    ["pattern"] = rule.Pattern, ["key"] = rule.Key, ["required"] = rule.Required,
                }).ToArray();
            var preamble = profile.ReaderOptions?.Preamble;
            if (preamble is { Enabled: true })
            {
                // Plain dictionaries keep the node config JSON-serializable and
                // identical after a persisted workflow is reloaded.
                config["preamble"] = new Dictionary<string, object?>
                {
                    ["enabled"] = true,
                    ["maxLines"] = preamble.MaxLines,
                    ["separators"] = (preamble.Separators ?? CsvPreamble.DefaultSeparators).ToArray(),
                    ["keyMap"] = preamble.KeyMap?.ToDictionary(
                        pair => pair.Key, pair => pair.Value, StringComparer.OrdinalIgnoreCase)
                        ?? new Dictionary<string, string>(StringComparer.OrdinalIgnoreCase),
                    ["required"] = (preamble.Required ?? []).ToArray(),
                    ["keepUnmapped"] = preamble.KeepUnmapped,
                    ["endPattern"] = preamble.EndPattern ?? string.Empty,
                };
            }
            else if (preamble is not null || node.Config.ContainsKey("preamble"))
            {
                // FileProfile is authoritative for reader options: a disabled or
                // absent profile preamble must clear a template-level one rather
                // than letting stale "enabled = true" config win at run time.
                // Keeping the key absent when neither side configures it avoids
                // changing every reader node's stage fingerprint.
                config["preamble"] = new Dictionary<string, object?> { ["enabled"] = false };
            }
        }
        var columns = profile.Columns ?? [];
        if (IndustrialNodeKinds.IsMapping(type))
        {
            config["mapping"] = columns.Count > 0
                ? columns.ToDictionary(column => column.Target, column => column.Source,
                    StringComparer.OrdinalIgnoreCase)
                : profile.Mapping.ToDictionary(
                    pair => pair.Key, pair => pair.Value?.ToString() ?? string.Empty,
                    StringComparer.OrdinalIgnoreCase);
            if (columns.Count > 0) config["columns"] = columns;
            config["headerCheck"] = profile.HeaderCheck;
            config["autoColumns"] = profile.AutoColumns;
            config["dropUnmapped"] = !profile.AutoColumns;
            config["metadataRules"] = (profile.MetadataRules ?? [])
                .Select(rule => new Dictionary<string, object?>
                {
                    ["from"] = rule.From, ["pattern"] = rule.Pattern,
                    ["key"] = rule.Key, ["required"] = rule.Required,
                }).ToArray();
        }
        if (IndustrialNodeKinds.IsValidation(type))
        {
            config["required"] = columns.Count > 0
                ? columns.Where(column => column.Required).Select(column => column.Target).ToArray()
                : profile.RequiredFields.ToArray();
        }
        if (IndustrialNodeKinds.IsSink(type) && !IndustrialNodeKinds.IsArchive(type))
        {
            // Go parity: each file format writes to its own table, and each
            // business can own a separate file registry table on the same target.
            config["table"] = profile.TargetTable;
            config["businessGroup"] = profile.BusinessGroup;
            // An empty profile value means "use the target resource default";
            // clear any template-level table so the profile stays authoritative.
            config["fileTable"] = profile.FileTable;
            if (columns.Count > 0)
                config["columnTypes"] = columns.ToDictionary(column => column.Target,
                    column => column.Type, StringComparer.OrdinalIgnoreCase);
        }
        return node with { Config = config };
    }

    public static WorkflowDefinition BindParameters(
        WorkflowDefinition definition, IReadOnlyDictionary<string, string> values)
    {
        string Replace(string? text)
        {
            if (string.IsNullOrEmpty(text)) return text ?? string.Empty;
            foreach (var pair in values)
                text = text.Replace($"{{{{{pair.Key}}}}}", pair.Value, StringComparison.OrdinalIgnoreCase);
            return text;
        }
        object? ReplaceValue(object? value) => value switch
        {
            string text => Replace(text),
            // Workflow definitions arrive over the JSON command boundary, where
            // object-typed config values deserialize as JsonElement rather than
            // string. Substitution must work for both shapes.
            JsonElement element when element.ValueKind == JsonValueKind.String =>
                Replace(element.GetString()),
            JsonValue node when node.TryGetValue<string>(out var nodeText) => Replace(nodeText),
            _ => value,
        };
        return definition with
        {
            Nodes = definition.Nodes.Select(node => node with
            {
                Config = node.Config.ToDictionary(pair => pair.Key,
                    pair => ReplaceValue(pair.Value), StringComparer.Ordinal),
            }).ToArray(),
            ResourceReferences = definition.ResourceReferences.Select(Replace)
                .Where(value => value.Length > 0).ToArray(),
        };
    }
}
