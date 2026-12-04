using GenHTTP.Lambda.Services.Features;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Optimization;
using GenHTTP.Lambda.Services.QuietHours;
using GenHTTP.Lambda.Services.Showcase;
using GenHTTP.Lambda.Services.Source;

namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// Everything about one lambda for the operator, built around a single
/// <see cref="LambdaSummarySnapshot"/> so none of its underlying records are
/// queried more than once.
/// </summary>
public sealed record OperatorLambdaDetail(
    LambdaSummarySnapshot Summary,
    IReadOnlyList<string> Tiers,
    IReadOnlyList<ObservedEditorAddress> EditorAddresses,
    string? Caller,
    LambdaUses Uses,
    ShowcaseInfo? Showcase,
    SourceSettings? Source,
    IReadOnlyList<FeatureInfo> Features,
    TypicalDay TypicalDay,
    OptimizationRecord? Optimization
);
