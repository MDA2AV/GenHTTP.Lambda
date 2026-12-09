using GenHTTP.Lambda.Integrations.Databases;

namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The class a lambda opens connections to its database through, generated
/// into it as <c>Database</c>.
/// </summary>
internal static class DatabaseScaffold
{

    /// <summary>
    /// The database of the lambda, as its code connects to it:
    /// <c>await using var connection = await Database.GetConnectionAsync();</c>,
    /// or <c>await using var db = new Records(await Database.GetConnectionAsync());</c>
    /// for a context of Entity Framework Core - and <c>Database.GetConnection()</c>,
    /// as code written before calls it.
    /// </summary>
    /// <remarks>
    /// Like the secrets, the class holds functions the platform hands it once
    /// the lambda is loaded, and the code never sees where the database is.
    /// Each call opens a connection of its own, taken from a pool, which the
    /// caller disposes of - one per request, not one shared between requests.
    /// The plain call is the awaited one through the platform's bridge, which
    /// waits for nothing where the database answers at once.
    ///
    /// Declared to return what the database integration says (<see cref="DatabaseBinding.Connection"/>):
    /// a <c>DbConnection</c>, which every database has, or the connection of
    /// the integration's own library where code written before names it.
    ///
    /// Throws while the database is switched off, with what to do about it,
    /// which is what the log then says.
    /// </remarks>
    internal static string Code(DatabaseBinding binding) => $$"""
        internal sealed class {{SourceBuilder.DatabaseType}}
        {
            private static global::System.Func<global::System.Data.Common.DbConnection> {{SourceBuilder.SecretSource}} = null;

            private static global::System.Func<global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<global::System.Data.Common.DbConnection>> {{SourceBuilder.AsyncSource}} = null;

            /// <summary>
            /// Opens a connection to the database of this lambda, for plain SQL
            /// or for a DbContext of Entity Framework Core (options.UseDatabase(connection)).
            /// Dispose of it when done - it goes back to a pool, so one per request
            /// costs nothing. Await what is sent over it too: ToListAsync and
            /// SaveChangesAsync.
            /// </summary>
            public async global::System.Threading.Tasks.ValueTask<global::{{binding.Connection.FullName}}> GetConnectionAsync(global::System.Threading.CancellationToken cancellation = default)
                => (global::{{binding.Connection.FullName}})await AsyncSource()(cancellation);

            /// <summary>
            /// An open connection to the database of this lambda, opened with a plain
            /// call - prefer GetConnectionAsync, which waits for nothing where the
            /// database is on another machine. Dispose of it when done.
            /// </summary>
            public global::{{binding.Connection.FullName}} GetConnection() => (global::{{binding.Connection.FullName}})Source()();

            private static global::System.Func<global::System.Data.Common.DbConnection> Source()
                => {{SourceBuilder.SecretSource}} ?? throw new global::System.InvalidOperationException("The database of this lambda is not available here.");

            private static global::System.Func<global::System.Threading.CancellationToken, global::System.Threading.Tasks.ValueTask<global::System.Data.Common.DbConnection>> AsyncSource()
                => {{SourceBuilder.AsyncSource}} ?? throw new global::System.InvalidOperationException("The database of this lambda is not available here.");
        }
        """;

}
