using Industrial.Contracts;
using Industrial.Core;
using Industrial.Persistence;

namespace Industrial.Tests;

/// <summary>A deleted FileProfile id must not carry stale immutable versions
/// into a later profile that reuses the same id.</summary>
public sealed class FileProfileVersionTests
{
    [Fact]
    public async Task RemovingAProfileClearsItsVersionHistoryBeforeIdReuse()
    {
        var dbPath = Path.Combine(Path.GetTempPath(),
            $"industrial-profile-version-{Guid.NewGuid():N}.db");
        try
        {
            var newDb = () => IndustrialStore.Create(dbPath);
            await using (var db = newDb()) { }
            var profiles = new FileProfileRegistry(newDb);
            var now = DateTimeOffset.UtcNow;
            var first = await profiles.RegisterAsync(new FileProfileDefinition(
                "p-reuse", "Old", 0, "old.csv", "csv", ",", true, "utf-8",
                new Dictionary<string, object?>(), [], true, now, now));
            await profiles.RegisterAsync(first with { FileNamePattern = "old-v2.csv" });

            Assert.Equal("old.csv", (await profiles.GetAsync("p-reuse", 1))!.FileNamePattern);
            Assert.True(await profiles.RemoveAsync("p-reuse"));
            Assert.Null(await profiles.GetAsync("p-reuse", 1));
            Assert.Null(await profiles.GetAsync("p-reuse", 2));

            var fresh = await profiles.RegisterAsync(new FileProfileDefinition(
                "p-reuse", "Fresh", 0, "fresh.csv", "csv", ",", true, "utf-8",
                new Dictionary<string, object?>(), [], true, now, now));
            Assert.Equal(1, fresh.Version);
            Assert.Equal("fresh.csv", (await profiles.GetAsync("p-reuse"))!.FileNamePattern);
            Assert.Null(await profiles.GetAsync("p-reuse", 1));

            await profiles.RegisterAsync(fresh with { FileNamePattern = "fresh-v2.csv" });
            Assert.Equal("fresh.csv", (await profiles.GetAsync("p-reuse", 1))!.FileNamePattern);
        }
        finally
        {
            if (File.Exists(dbPath)) File.Delete(dbPath);
        }
    }
}
