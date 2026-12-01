namespace GenHTTP.Lambda.Integrations.Local;

/// <summary>
/// Keeps the log of the installation in memory - the newest few thousand
/// events, for the operator, the owners and their agents to read - and writes
/// the platform's records to the console, which is what survives a restart:
/// what every installation does unless it sends its log elsewhere.
/// </summary>
/// <example>
/// <code>
/// LambdaPlatform.Create().Log(LocalLog.Create().Lines(20_000))
/// </code>
/// </example>
public static class LocalLog
{

    public static LocalLogBuilder Create() => new();

}
