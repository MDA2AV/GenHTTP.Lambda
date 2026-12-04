namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// Totals counted since the server came up.
/// </summary>
public sealed record TrafficSnapshot(long Requests, long Failed, long Upgrades, int OpenSockets);
