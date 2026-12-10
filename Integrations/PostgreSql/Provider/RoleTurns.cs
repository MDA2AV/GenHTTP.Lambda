namespace GenHTTP.Lambda.Integrations.PostgreSql;

/// <summary>
/// Takes turns over the role of a lambda on this server, one lambda at a time.
/// </summary>
/// <remarks>
/// Striped as the platform's turns are, rather than one semaphore per lambda,
/// so it does not grow with the lambdas a server has reached since it
/// started; two lambdas sharing a stripe merely wait for each other. Waited
/// for asynchronously, since what a turn encloses awaits the server.
///
/// It only keeps this server's requests from doing the same twice. Other
/// servers of the installation are not held by it: the statements that make
/// a role and set its password are safe to meet in the database.
/// </remarks>
internal sealed class RoleTurns : IDisposable
{
    private readonly SemaphoreSlim[] _stripes = [.. Enumerable.Range(0, 64).Select(_ => new SemaphoreSlim(1, 1))];

    /// <summary>
    /// Waits for the turn of a lambda's role.
    /// </summary>
    /// <returns>The turn, held until it is disposed of</returns>
    public async ValueTask<IDisposable> TakeAsync(long lambdaId, CancellationToken cancellation)
    {
        var stripe = _stripes[(int)((ulong)lambdaId % (ulong)_stripes.Length)];

        await stripe.WaitAsync(cancellation);

        return new Turn(stripe);
    }

    public void Dispose()
    {
        foreach (var stripe in _stripes)
        {
            stripe.Dispose();
        }
    }

    /// <summary>
    /// A stripe taken, given back once.
    /// </summary>
    private sealed class Turn(SemaphoreSlim stripe) : IDisposable
    {
        private int _released;

        public void Dispose()
        {
            if (Interlocked.Exchange(ref _released, 1) == 0)
            {
                stripe.Release();
            }
        }
    }

}
