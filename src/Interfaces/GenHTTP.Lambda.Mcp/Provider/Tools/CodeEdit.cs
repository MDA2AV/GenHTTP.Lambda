using GenHTTP.Api.Content.Documentation;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// A replacement of text within a file, as change_code takes it.
/// </summary>
public sealed record CodeEdit(
    [Summary("The file to change.")] string File,
    [Summary("Text that occurs exactly once in the file.")] string Find,
    [Summary("What to put in its place.")] string Replace);
