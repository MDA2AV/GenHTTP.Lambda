using GenHTTP.Lambda.Data;
using GenHTTP.Lambda.Data.Entities;
using GenHTTP.Lambda.Services.Agents;
using GenHTTP.Lambda.Services.Meta.Model;

namespace GenHTTP.Lambda.Services.Features;

/// <summary>
/// Maps feature rows to their DTOs and formats feature-specific messages.
/// </summary>
internal static class FeatureDescriber
{

    /// <summary>
    /// Projects a feature row into the shape returned to callers.
    /// </summary>
    public static FeatureInfo Describe(FeatureEntity feature, int? newest)
    {
        var options = feature.Writer != null ? StoredOptions.Of(feature.AgentOptions, feature.AgentModel, feature.AgentEffort) : null;

        return new(feature.Key, feature.Name, feature.Branch, feature.Specification, feature.Change, feature.BaseVersion, newest, VersionOriginNames.Name(feature.Origin),
                   feature.Created, feature.Modified, feature.Previewed != null, feature.Previewed != null && feature.PreviewOf == feature.Revision,
                   feature.Previewed, feature.Revision, VersionWriterNames.Name(feature.Writer), options?.GetValueOrDefault(AgentModelNames.ModelOption),
                   options?.GetValueOrDefault(AgentModelNames.EffortOption), options is { Count: > 0 } ? options : null, feature.AgentRun);
    }

    /// <summary>
    /// Who wrote what a feature holds, where the platform knows it.
    /// </summary>
    public static VersionAuthor? AuthorOf(FeatureEntity feature)
        => feature.Writer is { } writer ? new VersionAuthor(writer, StoredOptions.Of(feature.AgentOptions, feature.AgentModel, feature.AgentEffort), feature.AgentRun) : null;

    /// <summary>
    /// What somebody is told who tries to merge a feature that is not based on
    /// the newest version - which is also how to get it there.
    /// </summary>
    public static string Behind(FeatureEntity feature, int? newest)
        => $"The feature '{feature.Name}' is based on version {feature.BaseVersion}, but the newest version is {newest}: merging it now would undo "
         + $"what {(newest - feature.BaseVersion == 1 ? $"version {newest}" : $"versions {feature.BaseVersion + 1} to {newest}")} changed. "
         + $"Bring those changes into the feature first - read version {newest} (read_lambda with version, or GET /api/v1/lambdas/{{privateKey}}/versions/{newest}), "
         + $"compare it with version {feature.BaseVersion}, and change the feature to match - then move its base to {newest} "
         + $"(update_feature with base: {newest}, or PATCH the feature with base) and merge again.";

}
