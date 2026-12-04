using GenHTTP.Lambda.Integrations.Logging;
using GenHTTP.Lambda.Services.Diagnostics;
using GenHTTP.Lambda.Services.Logging;

namespace GenHTTP.Lambda.Services.Operator.Model;

/// <summary>
/// A page of the server log with its metadata, shared by the REST API and the
/// operator's MCP endpoint.
/// </summary>
public sealed record OperatorLogSnapshot(LogRead Read, LogCapabilities Capabilities, bool CapturesLambdaOutput,
                                         bool KeepsAddresses, LastRun? PreviousRun, string? KeptBy);
