using System.Net;

using GenHTTP.Api.Protocol;

using GenHTTP.Lambda.Integrations.Logging;

namespace GenHTTP.Lambda.Services.Diagnostics;

/// <summary>
/// The parts of a request worth keeping against every line it causes.
/// </summary>
/// <param name="Domain">
/// The host of a lambda the request was addressed to - its subdomain of the
/// hosting domain, or a domain of its own - or nothing for a request to the
/// platform, whose host is the same on every line and would say nothing.
/// </param>
/// <param name="Peer">
/// The address the connection came from, never a forwarded one - what a
/// change of a lambda is recorded against (see <c>EditorAddresses</c>). Kept
/// only where the addresses are, like <paramref name="Client"/>.
/// </param>
public sealed record CallerInfo(string? Client, string? Agent, string Method, string Path, string? Country = null, string? Place = null,
                                string? Domain = null, IPAddress? Peer = null)
{

    /// <summary>
    /// Who this is, as every event of the request names them - made once, and
    /// shared by all of them.
    /// </summary>
    public LogCaller Log { get; } = new(Client, Agent, Country, Place, Domain);

    /// <summary>
    /// Reads them off a request.
    /// </summary>

    /// <remarks>
    /// A forwarded address is recorded as what was claimed and what it arrived
    /// from, both, because the header is written by the sender: taking it at
    /// face value would let anyone put any address in this log, and ignoring
    /// it would name the proxy on every line of a proxied installation.
    /// </remarks>
    public static CallerInfo From(IRequest request, bool addresses, GeoTable? geo = null, GeoPlaces? places = null,
                                  string? domain = null)
    {
        var peer = Format(request.Client.Address);

        var claimed = First(request.Header.Headers.GetEntry("X-Forwarded-For"));

        var address = claimed == null || claimed == peer ? peer : $"{claimed} via {peer}";

        // the country is placed whether or not the address is kept: it names
        // nobody, and the owner's analytics count visits by it
        var client = addresses ? address : null;

        return new CallerInfo(
            client,
            Trim(request.Header.Headers.GetEntry("User-Agent"), 200),
            request.Header.Method.ToString(),
            request.Header.Path.ToString(),
            // looked up once here rather than per line, and the codes are
            // already shared by the table that produced them
            geo?.CountryOf(address),
            // a town and a network, where a database has one
            Empty(places?.Find(client)?.Describe()),
            // a host of a lambda, read off every request it serves
            domain,
            addresses ? request.Client.Address : null
        );
    }

    private static string? Format(IPAddress? address)
    {
        if (address == null)
        {
            return null;
        }

        var text = address.ToString();

        // an IPv4 client reaching a dual stack socket arrives wearing a v6
        // mapping, which is the same address written in a way nobody searches
        // their logs for
        return text.StartsWith("::ffff:", StringComparison.Ordinal) ? text[7..] : text;
    }

    private static string? First(string? forwarded)
    {
        if (string.IsNullOrWhiteSpace(forwarded))
        {
            return null;
        }

        // the leftmost is the original client, the rest are the hops
        var cut = forwarded.IndexOf(',');

        return Trim(cut < 0 ? forwarded : forwarded[..cut], 60);
    }

    private static string? Empty(string? value) => string.IsNullOrEmpty(value) ? null : value;

    private static string? Trim(string? value, int most)
    {
        if (string.IsNullOrWhiteSpace(value))
        {
            return null;
        }

        value = value.Trim();

        return value.Length <= most ? value : value[..most];
    }

}
