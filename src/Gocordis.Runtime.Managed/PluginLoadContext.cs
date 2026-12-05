using System.Collections.Concurrent;
using System.Reflection;
using System.Runtime.Loader;
using Gocordis.Runtime.Contracts;

namespace Gocordis.Runtime.Managed;

/// <summary>
/// One collectible load context per plugin. The shared contract assembly is
/// deliberately resolved by the default context so plugin and host agree on
/// type identity; all other assemblies come from the plugin's dependency graph.
/// ALC is not a security sandbox — process isolation remains available.
/// </summary>
public sealed class PluginLoadContext : AssemblyLoadContext
{
    private readonly AssemblyDependencyResolver _resolver;
    private readonly HashSet<string> _sharedAssemblies;

    public PluginLoadContext(
        string pluginAssemblyPath,
        IEnumerable<string>? sharedAssemblies = null)
        : base($"plugin:{Path.GetFileNameWithoutExtension(pluginAssemblyPath)}", isCollectible: true)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(pluginAssemblyPath);
        _resolver = new AssemblyDependencyResolver(Path.GetFullPath(pluginAssemblyPath));
        // The two framework contract assemblies are ALWAYS shared: custom
        // shared names extend this set, never replace it. Replacing would make
        // Key<T>/Component identities diverge from the host and break every
        // plugin that did not explicitly re-declare them.
        _sharedAssemblies = new HashSet<string>(StringComparer.Ordinal)
        {
            typeof(Core.Component).Assembly.GetName().Name!,
            typeof(Plugins.PluginManifest).Assembly.GetName().Name!,
        };
        if (sharedAssemblies is not null)
        {
            foreach (var name in sharedAssemblies)
            {
                _sharedAssemblies.Add(name);
            }
        }
    }

    protected override Assembly? Load(AssemblyName assemblyName)
    {
        // Every host-shared contract assembly must keep one identity, otherwise
        // typed keys and static registries differ between host and plugin.
        if (assemblyName.Name is { } name && _sharedAssemblies.Contains(name))
        {
            return null;
        }

        var path = _resolver.ResolveAssemblyToPath(assemblyName);
        return path is null ? null : LoadFromBytes(path);
    }

    /// <summary>
    /// Loads an assembly into this collectible context from bytes, not by
    /// path. LoadFromAssemblyPath keeps the staged DLL mapped until the ALC
    /// is reclaimed, which on Windows blocks delete/restage during upgrade
    /// and uninstall. Reading bytes releases the file handle immediately and
    /// leaves collectibility and type identity unchanged.
    /// </summary>
    public Assembly LoadFromBytes(string path)
    {
        var bytes = File.ReadAllBytes(path);
        using var stream = new MemoryStream(bytes);
        return LoadFromStream(stream);
    }

    protected override IntPtr LoadUnmanagedDll(string unmanagedDllName)
    {
        var path = _resolver.ResolveUnmanagedDllToPath(unmanagedDllName);
        return path is null ? IntPtr.Zero : LoadUnmanagedDllFromPath(path);
    }
}

public sealed record LoadedManagedPlugin(
    string Id,
    PluginLoadContext Context,
    Core.Component Component,
    GenerationHandle Generation,
    // Taken at load time. After Context.Unload() any surviving strong
    // reference — including a record field — would root the context forever,
    // so reclamation is observed only through this weak reference.
    WeakReference ContextRef);

/// <summary>Managed runtime adapter: load, instantiate and reclaim plugin assemblies.</summary>
public sealed class ManagedPluginLoader
{
    // Concurrency contract: load/unload/dispose are serialized internally so a
    // direct concurrent caller cannot interleave generation bookkeeping. The
    // product path additionally serializes via PluginRegistry's gate.
    private readonly object _pluginsGate = new();
    private readonly Dictionary<string, LoadedManagedPlugin> _plugins = [];
    private readonly ConcurrentDictionary<string, GenerationTracker> _generations =
        new(StringComparer.Ordinal);

    public IReadOnlyDictionary<string, LoadedManagedPlugin> Plugins => _plugins;

    /// <summary>The fence for one plugin id. Reused across retire/reload cycles.</summary>
    public GenerationTracker GenerationsFor(string id) =>
        _generations.GetOrAdd(id, _ => new GenerationTracker());

    public LoadedManagedPlugin Load(
        string id, string assemblyPath, string typeName,
        IReadOnlyList<string>? sharedAssemblies = null,
        Core.ICapabilityCatalog? catalog = null)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(id);
        lock (_pluginsGate)
        {
        if (_plugins.ContainsKey(id))
        {
            throw new InvalidOperationException(
                $"plugin '{id}' is already loaded (live: {string.Join(", ", _plugins.Keys)})");
        }

        GenerationHandle? generation = null;
        PluginLoadContext? context = null;
        try
        {
            // Promote declared contracts into the default ALC before creating
            // the plugin ALC. PluginLoadContext returns null for shared names,
            // so the single default-context copy becomes the shared identity.
            var shared = SharedAssemblyRegistry.EnsureLoaded(
                sharedAssemblies, Path.GetDirectoryName(Path.GetFullPath(assemblyPath))!);
            generation = GenerationsFor(id).Begin();
            context = new PluginLoadContext(assemblyPath, shared);
            var assembly = context.LoadFromBytes(Path.GetFullPath(assemblyPath));
            var type = assembly.GetType(typeName, throwOnError: true)!;
            if (!typeof(Core.Component).IsAssignableFrom(type))
            {
                throw new InvalidOperationException($"'{typeName}' is not a {nameof(Core.Component)}");
            }

            var component = Instantiate(type, catalog);
            var plugin = new LoadedManagedPlugin(id, context, component, generation, new WeakReference(context));
            context = null; // ownership transferred to the plugin record
            _plugins[id] = plugin;
            return plugin;
        }
        catch
        {
            generation?.Abandon();
            context?.Unload();
            throw;
        }
        }
    }

    /// <summary>
    /// Creates a plugin that opts into cross-backend capabilities by declaring a
    /// constructor taking <see cref="Core.ICapabilityCatalog"/>. Plugins that do
    /// not opt in keep the parameterless path and their own static Key<T> values.
    /// </summary>
    private static Core.Component Instantiate(Type type, Core.ICapabilityCatalog? catalog)
    {
        if (catalog is not null)
        {
            var constructor = type.GetConstructor([typeof(Core.ICapabilityCatalog)]);
            if (constructor is not null)
            {
                return (Core.Component)constructor.Invoke([catalog]);
            }
        }

        return (Core.Component)Activator.CreateInstance(type)!;
    }

    /// <summary>Unfenced unload retained for explicit host-driven teardown.</summary>
    public void Unload(string id) => Unload(id, expected: null);

    /// <summary>
    /// Fenced unload. A stale generation (one superseded by a newer load) can
    /// never unload the ALC that belongs to the newer generation.
    /// </summary>
    public bool Unload(string id, GenerationHandle? expected)
    {
        if (expected is not null && !expected.Release())
        {
            return false;
        }

        // The gate guards only the ownership transition. Reclaiming a context
        // needs process-wide GC rounds and must never run under this lock, or
        // every other load/unload is blocked by one plugin's retirement.
        var retiring = Detach(id);
        if (retiring is null)
        {
            return false;
        }

        // Detach returns only a weak reference: keeping the plugin record
        // alive here would root its load context and make the reclaim wait
        // observe a live weak reference for the whole bounded loop.
        WaitForReclaim([retiring.Value]);
        return true;
    }

    /// <summary>Removes a plugin from the owner table and schedules its ALC
    /// unload. Returns only observable identity, never the plugin record, so
    /// no caller holds a strong reference to the context while waiting for
    /// reclamation. No GC here — the caller decides when to observe it.</summary>
    private (string Id, WeakReference ContextRef)? Detach(string id)
    {
        lock (_pluginsGate)
        {
            if (!_plugins.Remove(id, out var plugin))
            {
                return null;
            }

            plugin.Context.Unload();
            return (plugin.Id, plugin.ContextRef);
        }
    }

    public async ValueTask DisposeAsync()
    {
        List<(string Id, WeakReference Reference)> retiring;
        lock (_pluginsGate)
        {
            retiring = _plugins.Values
                .Select(plugin =>
                {
                    plugin.Context.Unload();
                    return (plugin.Id, plugin.ContextRef);
                })
                .ToList();
            _plugins.Clear();
        }

        // One bounded reclaim for the whole table, outside the gate, instead
        // of paying the GC loop once per plugin while holding it.
        WaitForReclaim(retiring);
        await ValueTask.CompletedTask;
    }

    private const int ReclaimRounds = 6;

    /// <summary>
    /// ALC.Unload only schedules reclamation; the runtime reclaims the context
    /// at the next garbage collection. Until that collection happens, Windows
    /// keeps the staged assembly files mapped and no caller can delete or
    /// restage the install directory. The documented unload order ends with
    /// "GC reclaim", so retirement waits for it here, bounded. A context still
    /// alive after the bound means something roots its types — that is a leak
    /// and is reported, not hidden.
    /// </summary>
    private static void WaitForReclaim(IReadOnlyList<(string Id, WeakReference Reference)> retiring)
    {
        if (retiring.Count == 0)
        {
            return;
        }

        for (var round = 0; round < ReclaimRounds; round++)
        {
            // Always drive a full collect / finalize / collect cycle before
            // judging the weak references. A context can already look dead
            // while the finalizer that releases its Windows file mapping is
            // still pending; returning on the first observation skips that
            // wait and leaves staged DLLs locked on delete or restage.
            GC.Collect();
            GC.WaitForPendingFinalizers();
            GC.Collect();
            if (!AnyAlive(retiring))
            {
                return;
            }
        }

        foreach (var (id, reference) in retiring)
        {
            if (reference.IsAlive)
            {
                Console.Error.WriteLine(
                    $"gocordis: plugin '{id}' load context was not reclaimed after unload " +
                    "(something still roots its types); staged files may stay locked on Windows");
            }
        }
    }

    private static bool AnyAlive(IReadOnlyList<(string Id, WeakReference Reference)> retiring)
    {
        foreach (var (_, reference) in retiring)
        {
            if (reference.IsAlive)
            {
                return true;
            }
        }

        return false;
    }
}
