using System.ComponentModel.DataAnnotations;

using GenHTTP.Api.Content.Documentation;

using GenHTTP.Lambda.Services.Deployment.Model;

namespace GenHTTP.Lambda.Mcp;

/// <summary>
/// A file as write_code, change_code and check_code take it.
/// </summary>
/// <remarks>
/// The encoding is checked with the rest of the files, by the rule the
/// API holds them to as well (<see cref="LambdaSource.Validate"/>), which
/// takes what agents send for text besides leaving it out.
/// </remarks>
public sealed record CodeFile(
    [Summary(McpToolFields.FileNameField)] string Name,
    [Summary("Contents, base64 if encoding says so. Left out with attachment.")] string? Code = null,
    [Summary("'base64' for binary files; omit otherwise.")] string? Encoding = null,
    [Summary("Instead of code: a file the person attached to their message, by its id (read_attachment), saved as it is - a logo, a photo, a document - without its bytes passing through you."), MaxLength(32)] string? Attachment = null);
