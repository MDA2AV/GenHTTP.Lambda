namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// What a log integration can do beyond keeping what it is handed, so the
/// pages offer what it does and say plainly what it does not.
/// </summary>
/// <param name="Reads">
/// Whether what was written can be read back (<see cref="ILogProvider.ReadAsync"/>):
/// the operator's log, an owner's, an agent's. Without, they are told that the
/// log is kept elsewhere.
/// </param>
/// <param name="Callers">
/// Whether it lists the callers it knows about (<see cref="ILogProvider.CallersAsync"/>)
/// for the operator.
/// </param>
/// <param name="Holds">
/// How many of the newest lines it holds in memory, where that is how it keeps
/// them: a reader reaches back as far as they do, and they are gone with the
/// process. Nothing for a log kept elsewhere.
/// </param>
public sealed record LogCapabilities(bool Reads, bool Callers, int? Holds = null)
{

    /// <summary>
    /// A log that only takes what it is handed, such as one that sends it to a
    /// server of its own.
    /// </summary>
    public static LogCapabilities WriteOnly { get; } = new(false, false);

}
