namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// Advisory warnings produced alongside a code save (dropped top-level folders
/// or migrations placed outside <c>resources/migrations/</c>), carried into the
/// final response without re-serializing it to JSON.
/// </summary>
internal sealed record SaveWarnings(string? Dropped = null, string? Misplaced = null);
