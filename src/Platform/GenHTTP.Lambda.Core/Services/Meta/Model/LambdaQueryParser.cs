using GenHTTP.Lambda.Data.Entities;

namespace GenHTTP.Lambda.Services.Meta.Model;

/// <summary>
/// Reads the query parameters of the operator's lambda listing into a
/// <see cref="LambdaQuery"/>, shared by the REST API and the operator's MCP
/// endpoint so both accept the same values and answer the same refusals.
/// </summary>
public static class LambdaQueryParser
{

    /// <summary>
    /// Parses a query whose <paramref name="uses"/> filter is a comma-separated
    /// string, as the REST API takes it.
    /// </summary>
    public static LambdaQuery Parse(string? search, string? tier, string? state, string? uses, string? view, int? created, string? sort, bool demos)
    {
        var features = string.IsNullOrWhiteSpace(uses)
            ? null
            : uses.Split(',', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

        return Parse(search, tier, state, features, view, created, sort, demos);
    }

    /// <summary>
    /// Parses a query whose <paramref name="uses"/> filter is already a list of
    /// feature names, as the operator's MCP endpoint takes it.
    /// </summary>
    public static LambdaQuery Parse(string? search, string? tier, string? state, IReadOnlyList<string>? uses, string? view, int? created, string? sort, bool demos)
        => new(
            string.IsNullOrWhiteSpace(search) ? null : search,
            string.IsNullOrWhiteSpace(tier) ? null : LambdaTierNames.Read(tier),
            ParseState(state),
            uses is { Count: > 0 } ? [.. uses.Select(ParseFeature)] : null,
            ParseView(view),
            created is > 0 ? TimeSpan.FromDays(created.Value) : null,
            ParseOrder(sort) ?? LambdaOrder.Newest,
            demos
        );

    private static LambdaState? ParseState(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return null;
        }

        return value.Trim().ToLowerInvariant() switch
        {
            "online" => LambdaState.Online,
            "offline" => LambdaState.Offline,
            "blocked" => LambdaState.Blocked,
            "expiring" => LambdaState.Expiring,
            _ => throw LambdaException.Invalid($"There is no state '{value}'. There are: online, offline, blocked, expiring.")
        };
    }

    private static LambdaFeature ParseFeature(string value)
        => value.Trim().ToLowerInvariant() switch
        {
            "database" => LambdaFeature.Database,
            "workspace" => LambdaFeature.Workspace,
            "secrets" => LambdaFeature.Secrets,
            "analytics" => LambdaFeature.Analytics,
            "showcase" => LambdaFeature.Showcase,
            "source" => LambdaFeature.Source,
            "domain" => LambdaFeature.Domain,
            "drafts" => LambdaFeature.Drafts,
            "connects" => LambdaFeature.Connects,
            "requested" => LambdaFeature.Requested,
            _ => throw LambdaException.Invalid($"There is no feature '{value}'. There are: database, workspace, secrets, analytics, showcase, source, domain, drafts, connects, requested.")
        };

    private static EditorView? ParseView(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return null;
        }

        return EditorViewNames.TryRead(value, out var view)
            ? view
            : throw LambdaException.Invalid($"There is no view '{value}'. There are: {string.Join(", ", Enum.GetValues<EditorView>().Select(v => EditorViewNames.Name(v).ToLowerInvariant()))}.");
    }

    private static LambdaOrder? ParseOrder(string? value)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return null;
        }

        return value.Trim().ToLowerInvariant() switch
        {
            "newest" => LambdaOrder.Newest,
            "oldest" => LambdaOrder.Oldest,
            "changed" => LambdaOrder.Changed,
            "visited" => LambdaOrder.Visited,
            "key" => LambdaOrder.Key,
            _ => throw LambdaException.Invalid($"There is no order '{value}'. There are: newest, oldest, changed, visited, key.")
        };
    }

}
