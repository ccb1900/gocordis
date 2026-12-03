using System.Text;

namespace Industrial.Core;

/// <summary>Resolves configured text encodings deterministically. Code pages
/// such as GB18030/GBK are not available on .NET unless the provider is
/// registered; silently falling back to UTF-8 would corrupt Chinese factory
/// files. Registration is process-wide and idempotent.</summary>
public static class EncodingCatalog
{
    static EncodingCatalog()
    {
        Encoding.RegisterProvider(CodePagesEncodingProvider.Instance);
    }

    public static Encoding Resolve(string? name)
    {
        var normalized = string.IsNullOrWhiteSpace(name) ? "utf-8" : name.Trim();
        try
        {
            return Encoding.GetEncoding(normalized);
        }
        catch (ArgumentException exception)
        {
            throw new InvalidOperationException(
                $"unsupported encoding '{normalized}'; use a registered .NET encoding such as utf-8, gb18030, gb2312, big5 or utf-16",
                exception);
        }
    }
}
