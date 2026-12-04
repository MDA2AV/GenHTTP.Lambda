using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Operator.Model;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// Shared MCP formatting helpers used across the operator's tool classes.
/// </summary>
internal static class OperatorFormat
{

    /// <summary>
    /// How much of a log line's detail - a stack trace, as a rule - one answer
    /// carries, in characters.
    /// </summary>
    private const int DetailLimit = 4000;

    /// <summary>
    /// A lambda in a listing, with what it has been doing since the server came
    /// up and without its editor key.
    /// </summary>
    internal static object Describe(ListedLambda item)
    {
        var l = item.Lambda;

        return new
        {
            publicKey = l.PublicKey,
            tier = l.Tier,
            label = l.Policy.Label,
            created = l.Created,
            modified = l.Modified,
            online = l.ActiveVersion,
            newest = l.LatestVersion,
            versions = l.Versions,
            onlineUntil = l.DeployedUntil,
            keptUntil = l.KeptUntil,
            domain = l.Domain,
            blocked = l.Blocked,
            connectivity = l.Connectivity?.Status is { } status ? ConnectivityStatusNames.Name(status) : null,
            uses = l.Uses == null ? null : Uses(l.Uses),
            visited = l.Visited,
            requests = item.Requests,
            failed = item.Failed,
            lastRequest = item.LastSeen
        };
    }

    /// <summary>
    /// A line's detail - a stack trace, as a rule - as far as one answer
    /// carries it.
    /// </summary>
    internal static string? Cut(string? detail)
        => detail is { Length: > DetailLimit } trace ? trace[..DetailLimit] + " [cut]" : detail;

    /// <summary>
    /// Which of the platform's features a lambda uses, by the names the
    /// listing's filter takes.
    /// </summary>
    private static IReadOnlyList<string> Uses(LambdaUses uses)
    {
        (bool Used, string Name)[] all =
        [
            (uses.Database, "database"),
            (uses.Workspace, "workspace"),
            (uses.Secrets, "secrets"),
            (uses.AnalyticsSince != null, "analytics"),
            (uses.Showcase, "showcase"),
            (uses.Source, "source"),
            (uses.Drafts > 0, "drafts")
        ];

        return [.. all.Where(u => u.Used).Select(u => u.Name)];
    }

}
