using GenHTTP.Lambda.Api;
using GenHTTP.Lambda.Integrations.Local.Provider;
using GenHTTP.Lambda.Api.Logging;

namespace GenHTTP.Lambda.Integrations.Local;

/// <summary>
/// Configures the log an installation keeps in memory.
/// </summary>
public sealed class LocalLogBuilder : IIntegrationBuilder<ILogProvider>
{
    private int _lines = 4000;

    private int _megabytes;

    private TimeSpan _repeats = TimeSpan.FromSeconds(10);

    private bool _console = true;

    #region Functionality

    /// <summary>
    /// How many events are kept before the oldest is dropped, from a hundred
    /// to a million - 4,000 by default.
    /// </summary>
    public LocalLogBuilder Lines(int lines)
    {
        _lines = lines;
        return this;
    }

    /// <summary>
    /// How much memory the text of the events kept may take; whichever of this
    /// and <see cref="Lines"/> runs out first decides. Zero, the default, allows
    /// half a kilobyte of text for every line.
    /// </summary>
    public LocalLogBuilder Memory(int megabytes)
    {
        _megabytes = megabytes;
        return this;
    }

    /// <summary>
    /// How long identical events are kept as one, counted, rather than each on
    /// its own - ten seconds by default; zero keeps every one.
    /// </summary>
    public LocalLogBuilder Repeats(TimeSpan window)
    {
        _repeats = window;
        return this;
    }

    /// <summary>
    /// Whether the platform's records are written to the console as well - on
    /// by default. Off where a host reads the log from memory alone, such as a
    /// test.
    /// </summary>
    public LocalLogBuilder Console(bool console)
    {
        _console = console;
        return this;
    }

    public ILogProvider Build(IntegrationContext context) => new LocalLogProvider(new LogRing(_lines, _megabytes, _repeats), _console ? context.Console : null);

    #endregion

}
