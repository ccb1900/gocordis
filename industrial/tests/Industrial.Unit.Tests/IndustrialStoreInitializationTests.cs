using Industrial.Persistence;
using Industrial.TestSupport;

namespace Industrial.Unit.Tests;

/// <summary>Several capability callers open a fresh ledger at the same time
/// during startup. Initialization must serialize per database path instead of
/// racing EnsureCreated/Migrate into "table already exists".</summary>
public sealed class IndustrialStoreInitializationTests
{
    [Fact]
    public async Task ConcurrentFirstOpenOfOneDatabaseIsSafe()
    {
        var root = Path.Combine(Path.GetTempPath(), $"industrial-store-init-{Guid.NewGuid():N}");
        Directory.CreateDirectory(root);
        var path = Path.Combine(root, "ledger.db");
        try
        {
            var contexts = await Task.WhenAll(Enumerable.Range(0, 16).Select(_ => Task.Run(() =>
                IndustrialStore.Create(path))));
            try
            {
                foreach (var context in contexts)
                {
                    Assert.True(context.Database.CanConnect());
                }
            }
            finally
            {
                foreach (var context in contexts) await context.DisposeAsync();
            }
            Assert.True(File.Exists(path));
        }
        finally
        {
            try { TempFiles.DeleteDirectory(root); } catch (IOException) { }
        }
    }
}
