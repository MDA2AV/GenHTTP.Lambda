namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// Which of a lambda's events a query asks for: those of the lambda and of
/// the previews of its features together, those of the lambda itself, or those
/// of one preview.
/// </summary>
/// <param name="Only">Whether the events are narrowed at all</param>
/// <param name="FeatureId">When narrowed, the feature whose preview is asked for, or nothing for the lambda itself</param>
public readonly record struct LogFeatures(bool Only, long? FeatureId)
{

    /// <summary>The lambda's and its previews' together.</summary>
    public static LogFeatures All => default;

    /// <summary>What the lambda itself caused, without its previews: what its owner and its agent read.</summary>
    public static LogFeatures None => new(true, null);

    /// <summary>What the preview of one feature caused.</summary>
    public static LogFeatures Of(long featureId) => new(true, featureId);

    /// <summary>
    /// Whether an event of this lambda, or of the preview of this feature, is asked for.
    /// </summary>
    public bool Match(long? featureId) => !Only || featureId == FeatureId;

}
