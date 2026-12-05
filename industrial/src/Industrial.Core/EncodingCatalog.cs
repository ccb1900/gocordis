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

    /// <summary>Resolves the configured encoding, expanding Go's "auto" mode
    /// against a prefix of the real file: BOM wins, otherwise valid UTF-8
    /// stays strict UTF-8 and anything else is GB18030. Both the reader and
    /// the consistency scanner must see the same decision or the same file
    /// would be counted differently from how it is parsed.</summary>
    public static Encoding ResolveForFile(string path, string? name)
    {
        var normalized = string.IsNullOrWhiteSpace(name) ? "utf-8" : name.Trim().ToLowerInvariant();
        if (normalized != "auto") return Resolve(name);

        using var stream = File.OpenRead(path);
        var prefix = new byte[4096];
        var read = stream.Read(prefix, 0, prefix.Length);
        return ResolveAuto(prefix.AsSpan(0, read));
    }

    public static Encoding ResolveAuto(ReadOnlySpan<byte> prefix)
    {
        if (prefix.Length >= 3 && prefix[0] == 0xEF && prefix[1] == 0xBB && prefix[2] == 0xBF)
            return Encoding.UTF8;
        if (prefix.Length >= 2 && prefix[0] == 0xFF && prefix[1] == 0xFE)
            return Encoding.Unicode;
        if (prefix.Length >= 2 && prefix[0] == 0xFE && prefix[1] == 0xFF)
            return Encoding.BigEndianUnicode;

        var strictUtf8 = new UTF8Encoding(encoderShouldEmitUTF8Identifier: false, throwOnInvalidBytes: true);
        try
        {
            strictUtf8.GetCharCount(prefix);
            return Encoding.UTF8;
        }
        catch (DecoderFallbackException)
        {
            return Resolve("gb18030");
        }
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
