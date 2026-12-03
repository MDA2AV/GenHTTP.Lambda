using System.Text.RegularExpressions;

using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Connectivity;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Hosting;
using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// Shared code checks and response formatting helpers reused across the public
/// MCP tool classes.
/// </summary>
internal static partial class McpCodeChecks
{

    /// <summary>
    /// Where a page names an address rather than linking to it: its meta tags
    /// and its canonical link.
    /// </summary>
    [GeneratedRegex(@"<meta\b[^>]*>|<link\b[^>]*\brel\s*=\s*[""']?canonical\b[^>]*>", RegexOptions.IgnoreCase | RegexOptions.CultureInvariant)]
    private static partial Regex NamedTags();

    #region Code checks

    /// <summary>
    /// Said when a save of every file leaves out folders the files before it
    /// had - which an agent that did not know they were there does without
    /// noticing: what a front end is built from, a tool's files - and which
    /// no page asks for the way a missing page of the documentation is asked
    /// for. Not said of single files, which a save of every file leaves out
    /// on purpose more often than not.
    /// </summary>
    public static string? Dropped(IReadOnlyList<VersionFile> had, IReadOnlyList<VersionFile> after)
    {
        static string? Folder(VersionFile file) => file.Name.Contains('/') ? file.Name[..file.Name.IndexOf('/')] + "/" : null;

        var kept = after.Select(Folder).OfType<string>().ToHashSet(StringComparer.Ordinal);

        var gone = had.Select(Folder).OfType<string>().Distinct(StringComparer.Ordinal).Where(f => !kept.Contains(f)).Order(StringComparer.Ordinal).ToList();

        if (gone.Count == 0)
        {
            return null;
        }

        var files = had.Count(f => Folder(f) is { } folder && gone.Contains(folder));

        return $"What this replaced had {string.Join(", ", gone)} - {files} files - and this save has none of {(gone.Count == 1 ? "it" : "them")}, since write_code replaces every file. "
             + "If that was not meant, save them again, or make changes with change_code, which keeps every file it is not told about.";
    }

    /// <summary>
    /// Said when a save keeps migrations at the top of the code, where a
    /// lambda kept them before its resources were a folder of their own - an
    /// agent used to that writes them there without noticing, and as code they
    /// are kept and never read: Evolve finds no migration, and makes no table.
    /// </summary>
    public static string? Misplaced(IReadOnlyList<VersionFile> files)
    {
        var stray = files.Any(f => f.Name.StartsWith("migrations/", StringComparison.Ordinal) && f.Name.EndsWith(".sql", StringComparison.OrdinalIgnoreCase));

        return stray
            ? "migrations/ at the top is a folder of the code, kept with the version and never read. Evolve applies the migrations in resources/migrations/ (Resources.Root + \"migrations\"): move them there."
            : null;
    }

    /// <summary>
    /// Said when a feature's code links to the lambda by its full address -
    /// or by the path it had below <c>/lambda/</c>, which leads there - and
    /// from the preview that is the live lambda, with its real data.
    /// </summary>
    /// <remarks>
    /// The program only - the C# and the resources: documentation that names
    /// the lambda's address is saying where it is, not linking there from a
    /// page, and what a front end is built from says it again in what it
    /// builds, if anywhere. The same goes for meta tags and a canonical link -
    /// og:image needs the full address, since social networks do not resolve
    /// a relative one, and the page itself never follows it.
    ///
    /// Text only, one file after another as it is read: a picture holds no link.
    /// </remarks>
    public static string? Leaks(IReadOnlyList<VersionFile> files, string publicKey, ILambdaAddresses addresses)
    {
        var address = addresses.Of(publicKey);

        // the host, so http, https, ws and wss are all caught
        var host = $"//{publicKey}.{addresses.Authority}";

        foreach (var file in files.Where(f => (f.IsCompiled || f.IsResource) && !f.Binary))
        {
            var code = file.ReadText();

            if (LinksTo(code, publicKey, host) && LinksTo(NamedTags().Replace(code, string.Empty), publicKey, host))
            {
                return $"The code links to the lambda by its full address, {address}. From the preview that is the live lambda, with its real data - not the feature's copy. Use relative paths (\"api/items\", not \"{address}api/items\").";
            }
        }

        return null;
    }

    private static bool LinksTo(string code, string publicKey, string host)
        => code.Contains(host, StringComparison.OrdinalIgnoreCase)
        || code.Contains($"{PlatformRoutes.LambdaBase}{publicKey}/", StringComparison.Ordinal)
        || code.Contains($"{PlatformRoutes.LambdaBase}{publicKey}\"", StringComparison.Ordinal);

    /// <summary>
    /// What is said when a version or a feature lacks the pages of its
    /// documentation and tests, where the next save is decided - and nothing
    /// when it has them.
    /// </summary>
    public static string? Unwritten(IReadOnlyList<VersionFile> files)
    {
        var missing = ContextPages.Missing(files);

        if (missing.Count == 0)
        {
            return null;
        }

        return missing.Count == LambdaSource.ExpectedPages.Count
            ? $"Nothing is written about this lambda yet. Add {string.Join(", ", missing)} with your next save: what the app is, who it is for and why; the technical decisions and why; how to test it. platform_guide says more under documentationAndTests."
            : $"Missing: {string.Join(", ", missing)}. Add it with your next save - platform_guide says what goes in it, under documentationAndTests.";
    }

    #endregion

    #region Formatting

    /// <summary>
    /// The versions saved after a feature's base, as a sentence begins with them.
    /// </summary>
    public static string Later(FeatureInfo feature)
        => feature.Newest - feature.Base == 1 ? $"version {feature.Newest} was" : $"versions {feature.Base + 1} to {feature.Newest} were";

    /// <summary>
    /// A feature as an agent reads it: where it answers, what it is based on,
    /// and whether it can be merged.
    /// </summary>
    public static object Brief(FeatureInfo feature, string origin) => new
    {
        feature = feature.Key,
        feature.Name,
        feature.Branch,
        @base = feature.Base,
        newest = feature.Newest,
        mergeable = feature.Mergeable,
        previewUrl = $"{origin}{feature.Path}",
        previewOnline = feature.Online,
        // said only where it matters: a preview online that serves an earlier save
        previewOutdated = feature.Online && !feature.Current ? true : (bool?)null,
        feature.Change
    };

    /// <summary>
    /// The domain of its own the lambda answers at instead of its publicUrl,
    /// which then sends visitors there - for an agent to call and to tell the
    /// user about. Always HTTPS, which plain requests are redirected to - the
    /// operator installs a certificate for the domain.
    /// </summary>
    public static string? DomainUrl(LambdaInfo lambda)
        => lambda.Domain != null && lambda.Policy.OwnDomain ? lambda.Address : null;

    public static IEnumerable<object> Diagnostics(IReadOnlyList<CompilationDiagnostic> diagnostics)
        => diagnostics.Select(d => new { file = d.File ?? LambdaSource.EntryName, d.Line, d.Column, d.Severity, d.Message });

    /// <summary>
    /// Whether a lambda may connect, as the tools say it.
    /// </summary>
    public static object Describe(ConnectivityInfo? info)
    {
        var known = info ?? ConnectivityInfo.None;

        return new { known.Allowed, known.Included, status = ConnectivityStatusNames.Name(known.Status), known.Changed, known.Purpose, known.Note };
    }

    /// <summary>
    /// How an agent is told to see how what it put online answers: with
    /// read_logs where the log can be read here, by calling it where the
    /// installation sends its log elsewhere.
    /// </summary>
    public static string LogsHint(bool reads, string reading, string calling) => reads ? reading : calling;

    #endregion

}
