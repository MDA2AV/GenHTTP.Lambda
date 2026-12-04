namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// What the running server process is, for the operator's telemetry doors.
/// </summary>
public sealed record ServerSnapshot(string Engine, string Version, string Framework, string Runtime, bool ServerGc,
                                    int Processors, DateTime Started, long UptimeSeconds, bool SharedProcess);
