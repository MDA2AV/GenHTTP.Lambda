using System.Collections.Concurrent;

using GenHTTP.Lambda.Integrations;
using GenHTTP.Lambda.Integrations.Logging;

namespace GenHTTP.Lambda.Tests.Infrastructure;

/// <summary>
/// A log that only takes what it is handed - as one that sends it to a log
/// server of its own does - played in the test's own process, so a test can
/// see every event the platform handed it.
/// </summary>
/// <remarks>
/// The log server is outside the process, so it is faked; what is faked is
/// the integration, the way <see cref="FakeAgentProvider"/> fakes the agent,
/// and the platform is the real one.
/// </remarks>
internal sealed class WriteOnlyLog : IIntegrationBuilder<ILogProvider>, ILogProvider
{
    private readonly ConcurrentQueue<LogEvent> _events = new();

    private YieldingIntegrations.Counter? _counter;

    private bool _throws;

    private volatile bool _disposed;

    #region Get-/Setters

    public LogCapabilities Capabilities => LogCapabilities.WriteOnly;

    /// <summary>
    /// Every event it was handed, in the order it was handed them.
    /// </summary>
    public IReadOnlyList<LogEvent> Events => [.. _events];

    /// <summary>
    /// How many events it was handed after it was disposed of.
    /// </summary>
    public int Late { get; private set; }

    #endregion

    #region Configuration

    public static WriteOnlyLog Create() => new();

    /// <summary>
    /// Says when it is prepared and disposed of, beside the other integrations.
    /// </summary>
    public WriteOnlyLog Counting(YieldingIntegrations.Counter counter)
    {
        _counter = counter;
        return this;
    }

    /// <summary>
    /// Throws on every event, as a broken integration would.
    /// </summary>
    public WriteOnlyLog Throwing()
    {
        _throws = true;
        return this;
    }

    public ILogProvider Build(IntegrationContext context) => this;

    #endregion

    #region Functionality

    public void Write(LogEvent entry)
    {
        if (_throws)
        {
            throw new InvalidOperationException("The log server is gone.");
        }

        if (_disposed)
        {
            Late++;
            return;
        }

        _events.Enqueue(entry);
    }

    public ValueTask PrepareAsync(CancellationToken cancellation = default)
    {
        _counter?.Happened("prepared log");
        return ValueTask.CompletedTask;
    }

    public IntegrationInfo Describe() => new(IntegrationKind.Log, "Elsewhere", [new IntegrationDetail("Server", "https://logs.example.com")]);

    public string? Guide(GuideContext context) => null;

    public ValueTask DisposeAsync()
    {
        _disposed = true;
        _counter?.Happened("disposed log");
        return ValueTask.CompletedTask;
    }

    #endregion

}
