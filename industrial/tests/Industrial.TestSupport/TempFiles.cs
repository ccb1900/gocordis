namespace Industrial.TestSupport;

/// <summary>Test-owned temporary trees. Windows releases SQLite's WAL and
/// shared-memory handles just after the last connection closes, so deleting a
/// ledger/stage root in that window throws a sharing violation and masks the
/// real assertion. Retry briefly; a persistent handle still fails the test.</summary>
public static class TempFiles
{
    public static void DeleteDirectory(string path)
    {
        if (!Directory.Exists(path)) return;
        for (var attempt = 0; ; attempt++)
        {
            try
            {
                Directory.Delete(path, recursive: true);
                return;
            }
            catch (IOException) when (attempt < 50)
            {
                Thread.Sleep(100);
            }
        }
    }
}
