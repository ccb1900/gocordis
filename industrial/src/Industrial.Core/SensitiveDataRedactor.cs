using System.Text.RegularExpressions;

namespace Industrial.Core;

/// <summary>Removes credential-shaped values from diagnostic text before it is
/// persisted or returned to an operator. Error messages remain useful for the
/// provider and failure category while database passwords and API tokens do
/// not become part of the execution ledger.</summary>
public static class SensitiveDataRedactor
{
    private static readonly Regex CredentialPair = new(
        """(?ix)(?<key>\"?(?:connection[_\s-]?string|password|passwd|pwd|secret|token|access[_-]?token|api[_-]?key|client[_-]?secret|authorization|username|user(?:name|\s*id)?|uid)\"?)(?<separator>\s*[:=]\s*)(?<value>\"(?:[^\"]|\"\")*\"|'(?:[^']|'')*'|[^;\s,}\]]+)""",
        RegexOptions.Compiled | RegexOptions.CultureInvariant | RegexOptions.NonBacktracking,
        TimeSpan.FromMilliseconds(100));

    private static readonly Regex AuthorizationScheme = new(
        "(?i)(?<key>authorization\\s*[:=]\\s*)(?:Bearer|Basic)\\s+[^\\s,;]+",
        RegexOptions.Compiled | RegexOptions.CultureInvariant | RegexOptions.NonBacktracking,
        TimeSpan.FromMilliseconds(100));

    private static readonly Regex UriCredentials = new(
        "(?i)(?<scheme>[a-z][a-z0-9+.-]*://)[^:/@\\s]+(?::[^/@\\s]*)?@",
        RegexOptions.Compiled | RegexOptions.CultureInvariant | RegexOptions.NonBacktracking,
        TimeSpan.FromMilliseconds(100));

    public static string Redact(string? text)
    {
        if (string.IsNullOrEmpty(text)) return text ?? string.Empty;
        try
        {
            var redacted = AuthorizationScheme.Replace(text, "${key}***");
            redacted = CredentialPair.Replace(redacted, match =>
                match.Groups["key"].Value + match.Groups["separator"].Value + "***");
            return UriCredentials.Replace(redacted, "${scheme}***@");
        }
        catch (RegexMatchTimeoutException)
        {
            // Never fall back to returning the original text: it may be a
            // provider diagnostic containing a credential.
            return "[diagnostic omitted because safe redaction timed out]";
        }
    }
}
