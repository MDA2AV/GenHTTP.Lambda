using GenHTTP.Lambda.Integrations.Databases;
using GenHTTP.Lambda.Integrations.Sqlite;

namespace GenHTTP.Lambda.Tests.Infrastructure;

/// <summary>
/// The files SQLite keeps the platform's own stores in, for the tests that
/// seed or read them beside the platform.
/// </summary>
internal static class PlatformFiles
{

    /// <summary>
    /// The platform's records, in the given data directory.
    /// </summary>
    public static string Records(string dataDirectory) => Path.Combine(dataDirectory, SqliteDatabase.FileOf(DatabaseStore.Platform));

    /// <summary>
    /// The owners' analytics, in the given data directory.
    /// </summary>
    public static string Analytics(string dataDirectory) => Path.Combine(dataDirectory, SqliteDatabase.FileOf(DatabaseStore.Analytics));

}
