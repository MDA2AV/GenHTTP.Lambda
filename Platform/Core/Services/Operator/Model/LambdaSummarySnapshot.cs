using GenHTTP.Lambda.Services.Data;
using GenHTTP.Lambda.Services.Logging;
using GenHTTP.Lambda.Services.Meta;
using GenHTTP.Lambda.Services.Meta.Model;
using GenHTTP.Lambda.Services.Secrets;
using GenHTTP.Lambda.Services.Settings;
using GenHTTP.Lambda.Services.Telemetry;
using GenHTTP.Lambda.Services.Workspace;

namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// Everything needed to present a lambda at a glance, loaded once for both
/// the owner's summary endpoint and the operator's detail view.
/// </summary>
public sealed record LambdaSummarySnapshot(
    LambdaInfo Lambda,
    long Id,
    IReadOnlyList<LambdaVersionInfo> Versions,
    IReadOnlyList<LambdaActivation> Activations,
    LambdaVersionInfo? Live,
    LambdaVersionInfo? Latest,
    int? MeasuredVersion,
    VersionFacts Facts,
    LambdaTraffic Traffic,
    IReadOnlyList<LogLine> Problems,
    WorkspaceListing Workspace,
    SecretListing Secrets,
    DataStoreInfo Database,
    ProductLimits Limits,
    bool Connects,
    DateTime Now
);
