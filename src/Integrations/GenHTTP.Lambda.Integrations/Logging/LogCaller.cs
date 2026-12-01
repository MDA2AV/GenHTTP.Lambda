namespace GenHTTP.Lambda.Integrations.Logging;

/// <summary>
/// Who was being answered when something happened, and where they asked.
/// </summary>
/// <remarks>
/// The same for every event of a request - its line, what the lambda printed,
/// what the server said while serving it.
/// </remarks>
/// <param name="Address">
/// The address the request came from, where the installation records them.
/// Where a proxy said whom it came for, the address it claimed followed by the
/// one it arrived from - <c>203.0.113.7 via 10.0.0.2</c> - since the header is
/// written by whoever sent it.
/// </param>
/// <param name="Agent">What the caller said it was - its user agent: it tells a crawler from a browser and proves nothing</param>
/// <param name="Country">The two letter code of the country the address is registered in, where it is known - where the range is registered, not where the person is</param>
/// <param name="Place">A town and a network the address belongs to, where they are looked up: "Aveiro, PT · MEO"</param>
/// <param name="Domain">The host of a lambda the request was addressed to - its subdomain or a domain of its own - or nothing for the platform's</param>
public sealed record LogCaller(string? Address, string? Agent, string? Country = null, string? Place = null, string? Domain = null);
