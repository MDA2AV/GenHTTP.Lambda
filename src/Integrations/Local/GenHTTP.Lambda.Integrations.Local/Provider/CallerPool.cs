using System.Collections.Concurrent;

using GenHTTP.Lambda.Integrations.Logging;

namespace GenHTTP.Lambda.Integrations.Local.Provider;

/// <summary>
/// Hands back one shared instance of a caller that keeps recurring.
/// </summary>
/// <remarks>
/// A million events from a few dozen callers is a million references and a
/// few dozen callers, not a million of them - which is the difference between
/// a caller costing eight bytes an event and costing a few hundred. The same
/// address, agent and place come back with every request they make.
///
/// Bounded, because the whole point is that the set is small: callers that
/// turn out to be a million distinct addresses stop being pooled rather than
/// becoming a second copy of the log. Past the bound a caller is kept as it
/// came, so the pool degrades into doing nothing rather than into a leak.
/// </remarks>
internal sealed class CallerPool(int most = 4096)
{

    private readonly ConcurrentDictionary<LogCaller, LogCaller> _held = new();

    public LogCaller? Share(LogCaller? caller)
    {
        if (caller == null)
        {
            return null;
        }

        if (_held.TryGetValue(caller, out var held))
        {
            return held;
        }

        if (_held.Count >= most)
        {
            return caller;
        }

        return _held.GetOrAdd(caller, caller);
    }

}
