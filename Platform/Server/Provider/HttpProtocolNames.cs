using GenHTTP.Api.Infrastructure;

namespace GenHTTP.Lambda.Server;

/// <summary>
/// What <c>LAMBDA_HTTP_PROTOCOLS</c> calls each set of HTTP versions, spelled
/// out here rather than taken from GenHTTP's enum, so a value that worked
/// keeps working whatever the framework renames.
/// </summary>
/// <remarks>
/// The names are the enum's as they were when the variable was introduced -
/// <c>Http1AndHttp2</c> - read in any case. <c>None</c> is left out: a port
/// that answers on no version of HTTP is no port.
/// </remarks>
internal static class HttpProtocolNames
{

    private static readonly (HttpProtocols Protocols, string Name)[] Known =
    [
        (HttpProtocols.Http1, "Http1"),
        (HttpProtocols.Http2, "Http2"),
        (HttpProtocols.Http3, "Http3"),
        (HttpProtocols.Http1AndHttp2, "Http1AndHttp2"),
        (HttpProtocols.Http1AndHttp3, "Http1AndHttp3"),
        (HttpProtocols.Http2AndHttp3, "Http2AndHttp3"),
        (HttpProtocols.All, "All")
    ];

    internal static IEnumerable<string> Names => Known.Select(k => k.Name);

    /// <summary>
    /// The protocols of a name, in any case.
    /// </summary>
    internal static bool TryRead(string? name, out HttpProtocols protocols)
    {
        foreach (var (known, spelled) in Known)
        {
            if (string.Equals(name?.Trim(), spelled, StringComparison.OrdinalIgnoreCase))
            {
                protocols = known;
                return true;
            }
        }

        protocols = default;
        return false;
    }

}
