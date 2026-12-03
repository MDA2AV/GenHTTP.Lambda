using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Deployment.Model;
using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Logging;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// What a tool call of a run of the agent is, as a step the pages can say in
/// their visitor's language: what it is about as it begins, and how it went
/// once the tool has answered.
/// </summary>
/// <remarks>
/// <para>
/// The platform records these itself, from the calls that carry a run's
/// credential, so they are the same whichever agent integration runs the
/// run - and one that knows nothing of the platform's tools still has its
/// steps shown in every language. Facts rather than sentences: the kind of
/// step, the files, the version, whether it went online, how many errors.
/// </para>
/// <para>
/// Each tool supplies its typed outcome directly through
/// <see cref="ToolOutcome"/> rather than having the payload re-serialized and
/// inspected by property name.
/// </para>
/// </remarks>
internal static class RunSteps
{

    #region Beginning

    public static AgentStep Of(string kind, string? feature = null, IReadOnlyList<string>? files = null, IReadOnlyList<string>? removed = null,
                               bool? whole = null, string? path = null, int? version = null, string? data = null, string? tool = null, string? named = null)
        => new(0, kind, Tool: tool, Files: files is { Count: > 0 } ? files : null, Removed: removed is { Count: > 0 } ? removed : null, Whole: whole,
               Path: path, Version: version, Feature: named, Preview: string.IsNullOrEmpty(feature) ? null : true, Data: data);

    public static IReadOnlyList<string> Names(IEnumerable<string?>? names) => [.. (names ?? []).Where(n => !string.IsNullOrWhiteSpace(n)).Select(n => n!).Distinct()];

    #endregion

    #region Finishing

    public static AgentStep Done(AgentStep step) => step with { Done = true };

    public static AgentStep Problem(AgentStep step, string? problem)
        => problem is { Length: > 0 } ? step with { Done = true, Problem = Clip(problem, 300) } : step with { Done = true };

    /// <summary>
    /// Finishes a save, deployment or merge step with the version, feature,
    /// online status and diagnostics the service returned.
    /// </summary>
    public static AgentStep Saved(AgentStep step, int? version = null, string? feature = null, bool? online = null,
                                  IReadOnlyList<CompilationDiagnostic>? diagnostics = null)
    {
        var done = step with { Done = true };

        if (feature != null)
        {
            done = done with { Feature = Clip(feature, 80) };
        }

        if (version is { } saved)
        {
            done = done with { Version = saved };
        }

        if (online is { } live)
        {
            done = done with { Online = live };
        }

        if (diagnostics != null)
        {
            done = done with { Errors = ErrorsIn(diagnostics) };
        }

        return done;
    }

    public static AgentStep CreatedFeature(AgentStep step, FeatureInfo feature)
        => step with { Done = true, Feature = Clip(feature.Name, 80), Version = feature.Base };

    public static AgentStep WithFeature(AgentStep step, string featureName)
        => step with { Done = true, Feature = Clip(featureName, 80) };

    public static AgentStep Checked(AgentStep step, IReadOnlyList<CompilationDiagnostic> diagnostics)
        => step with { Done = true, Errors = ErrorsIn(diagnostics) };

    public static AgentStep ReadLambda(AgentStep step, int? version, string? featureName)
    {
        var done = step with { Done = true };

        if (featureName != null)
        {
            done = done with { Feature = Clip(featureName, 80) };
        }

        if (version is { } read)
        {
            done = done with { Version = read };
        }

        return done;
    }

    public static AgentStep ReadLogs(AgentStep step, IReadOnlyList<LogLine> lines)
        => step with
        {
            Done = true,
            Problems = lines.Count(l => l.Level.Contains("error", StringComparison.OrdinalIgnoreCase)
                                     || l.Level.Contains("critical", StringComparison.OrdinalIgnoreCase))
        };

    public static AgentStep ReadAttachment(AgentStep step, string name)
        => step with { Done = true, Files = [name] };

    internal static int ErrorsIn(IReadOnlyList<CompilationDiagnostic> diagnostics)
        => diagnostics.Count(d => d.Severity.Contains("error", StringComparison.OrdinalIgnoreCase));

    internal static string Clip(string text, int longest) => text.Length > longest ? text[..longest] + "…" : text;

    #endregion

}
