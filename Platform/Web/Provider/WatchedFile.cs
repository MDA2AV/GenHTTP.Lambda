using System.Text.Json;

namespace GenHTTP.Lambda.Web;

/// <summary>
/// A file on disk whose parsed content is kept in memory and read again
/// whenever its modification timestamp changes.
/// </summary>
/// <remarks>
/// Used for files a frontend build writes beside the server (<c>index.html</c>,
/// <c>manifest.json</c>, <c>pages.json</c>, <c>prerender.json</c>), so
/// <c>npm run build</c> updates a running server without a restart while
/// ordinary requests pay only a timestamp check.
/// </remarks>
internal sealed class WatchedFile<T>(string path, Func<string, T> parse, T fallback)
{

    private volatile Snapshot? _snapshot;

    #region Functionality

    /// <summary>
    /// The parsed content as it was last written, or the fallback when the
    /// file does not exist or cannot be read or parsed.
    /// </summary>
    public T Read()
    {
        try
        {
            var written = File.GetLastWriteTimeUtc(path);

            if (_snapshot is { } known && known.Written == written)
            {
                return known.Value;
            }

            T value;

            if (!File.Exists(path))
            {
                value = fallback;
            }
            else
            {
                try
                {
                    value = parse(File.ReadAllText(path));
                }
                catch (JsonException)
                {
                    value = fallback;
                }
            }

            _snapshot = new Snapshot(written, value);

            return value;
        }
        catch (IOException)
        {
            return fallback;
        }
    }

    #endregion

    #region Types

    private sealed record Snapshot(DateTime Written, T Value);

    #endregion

}
