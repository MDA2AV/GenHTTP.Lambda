namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The members of the generated scope a context of Entity Framework Core is
/// configured on the lambda's connection with.
/// </summary>
internal static class ContextScaffold
{

    /// <summary>
    /// What a context of Entity Framework Core is configured with in a lambda:
    /// <c>options.UseDatabase(connection)</c> in its <c>OnConfiguring</c>.
    /// </summary>
    /// <remarks>
    /// An extension of the generated scope, which every file imports, so it is
    /// found inside a context - where <c>Database</c> is the context's own. It
    /// calls what the database integration configures a context with, handed
    /// over once the lambda is loaded, so the code names no database and runs
    /// on whichever keeps it. The context owns the connection, and disposes of
    /// it with itself.
    /// </remarks>
    internal const string Code = $$"""
            private static global::System.Action<global::Microsoft.EntityFrameworkCore.DbContextOptionsBuilder, global::System.Data.Common.DbConnection> {{SourceBuilder.ContextSource}} = null;

            /// <summary>
            /// Configures a DbContext of Entity Framework Core on the connection
            /// Database.GetConnectionAsync() opened, which the context then owns.
            /// </summary>
            internal static global::Microsoft.EntityFrameworkCore.DbContextOptionsBuilder UseDatabase(this global::Microsoft.EntityFrameworkCore.DbContextOptionsBuilder options,
                                                                                                    global::System.Data.Common.DbConnection connection)
            {
                Context()(options, connection);
                return options;
            }

            /// <summary>
            /// Configures a DbContext of Entity Framework Core on the connection
            /// Database.GetConnectionAsync() opened, which the context then owns.
            /// </summary>
            internal static global::Microsoft.EntityFrameworkCore.DbContextOptionsBuilder<TContext> UseDatabase<TContext>(this global::Microsoft.EntityFrameworkCore.DbContextOptionsBuilder<TContext> options,
                                                                                                                       global::System.Data.Common.DbConnection connection)
                where TContext : global::Microsoft.EntityFrameworkCore.DbContext
            {
                Context()(options, connection);
                return options;
            }

            private static global::System.Action<global::Microsoft.EntityFrameworkCore.DbContextOptionsBuilder, global::System.Data.Common.DbConnection> Context()
                => {{SourceBuilder.ContextSource}} ?? throw new global::System.InvalidOperationException("The database of this lambda is not available here.");
        """;

}
