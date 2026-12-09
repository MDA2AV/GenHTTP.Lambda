using GenHTTP.Lambda.Integrations.Databases;

using Microsoft.Data.Sqlite;

namespace GenHTTP.Lambda.Integrations.Sqlite;

/// <summary>
/// The database of an installation as SQLite files in its data directory,
/// which is what every installation has unless it chooses another.
/// </summary>
/// <example>
/// <code>
/// LambdaPlatform.Create().Database(SqliteDatabase.Create())
/// </code>
/// </example>
public static class SqliteDatabase
{

    public static SqliteDatabaseBuilder Create() => new();

    /// <summary>
    /// How a lambda is bound to a database SQLite keeps.
    /// </summary>
    /// <remarks>
    /// <see cref="SqliteConnection"/>, because code written before lambdas were
    /// taught a <c>DbConnection</c> names it - and the library with it, for
    /// what only SQLite has, such as the code of an error.
    /// </remarks>
    public static DatabaseBinding Binding { get; } = new(typeof(SqliteConnection), ["Microsoft.Data.Sqlite", "Microsoft.EntityFrameworkCore.Sqlite"], ["Microsoft.Data.Sqlite"]);

    /// <summary>
    /// The file in the data directory one of the platform's own stores is
    /// kept in, with SQLite's journal beside it.
    /// </summary>
    /// <remarks>
    /// Spelled out rather than made of the name of the store: the files are
    /// where the data of every installation is, whatever the store is called
    /// in the code. The platform's kept the name it had before there were
    /// others.
    /// </remarks>
    public static string FileOf(DatabaseStore store) => store switch
    {
        DatabaseStore.Platform => "lambda.db",
        DatabaseStore.Analytics => "analytics.db",
        _ => throw new ArgumentOutOfRangeException(nameof(store), store, "The platform keeps no such store.")
    };

}
