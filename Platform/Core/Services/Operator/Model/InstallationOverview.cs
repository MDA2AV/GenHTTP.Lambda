using GenHTTP.Lambda.Services.Census;
using GenHTTP.Lambda.Services.Telemetry;

namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// The installation at a glance for the operator's dashboards and tools.
/// </summary>
public sealed record InstallationOverview(LambdaCensus Census, OperatorAttention Attention, (long Size, long Free)? Disk,
                                          IReadOnlyList<ListedLambda> Newest, IReadOnlyList<LambdaActivity> Failing);
