namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// A caller a log knows about, and what it knows of them.
/// </summary>
/// <param name="Address">Their address, as the events name it (see <see cref="LogCaller.Address"/>)</param>
/// <param name="Place">The place it is registered at, where known</param>
/// <param name="Country">The two letter code of its country, where known</param>
/// <param name="Agent">What they said they were</param>
/// <param name="Events">How many events are about them, counting what was kept as one by what it stands for</param>
/// <param name="Failed">How many of them were at error or above</param>
/// <param name="First">When they were first seen in what the log holds</param>
/// <param name="Last">When they were last seen</param>
public sealed record LogCallerSummary(string Address, string? Place, string? Country, string? Agent, long Events, long Failed,
                                      DateTimeOffset First, DateTimeOffset Last);
