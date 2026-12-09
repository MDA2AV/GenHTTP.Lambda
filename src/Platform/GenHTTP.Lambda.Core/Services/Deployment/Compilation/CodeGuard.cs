using GenHTTP.Lambda.Services.Deployment.Model;

using Microsoft.CodeAnalysis;

namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// Rejects snippets that reach for capabilities a hosted lambda has no business
/// using: the file system of the host, other processes, or the reflection APIs
/// that would route around those rules - and, unless the lambda may, other
/// servers: HttpClient, sockets, WebSocket clients, mail.
/// </summary>
/// <remarks>
/// The door to the guard, which is four passes of its own: what is written,
/// read before anything is compiled (<see cref="SyntaxGuard"/>), and what only
/// the compiler can tell - a database connection or context of the lambda's
/// own (<see cref="DatabaseGuard"/>), a task waited for rather than awaited
/// (<see cref="WaitingGuard"/>) and, where the lambda may not connect to other
/// servers, what would connect on its behalf (<see cref="ConnectivityGuard"/>,
/// which also holds the names and namespaces the first pass refuses for it).
/// </remarks>
/// <remarks>
/// This is governance, not a sandbox - the compiled code still runs in process.
/// The second half of the story is <see cref="ReferenceProvider" />, which simply
/// does not hand the compiler the assemblies that would make most of this reachable.
/// </remarks>
public static class CodeGuard
{

    /// <summary>
    /// The id of a refusal for want of connectivity, so the editor and an agent can
    /// tell it from the rest.
    /// </summary>
    public const string ConnectivityId = ConnectivityGuard.Id;

    #region Functionality

    /// <summary>
    /// Whether the given name would be rejected in a snippet. Used to keep the
    /// suggestions of the editor in sync with what the guard allows.
    /// </summary>
    public static bool IsBanned(string name) => SyntaxGuard.IsBanned(name);

    /// <summary>
    /// Every name the code declares for itself, which the guard leaves alone
    /// whatever it is called.
    /// </summary>
    public static HashSet<string> Declared(SyntaxNode root) => SyntaxGuard.Declared(root);

    /// <summary>
    /// Inspects a parsed file as it is written, before anything is compiled,
    /// and returns a message for every rule it breaks.
    /// </summary>
    /// <param name="declared">What the code declares across all of its files, see <see cref="Declared"/></param>
    /// <param name="connectivity">Whether the lambda may connect to other servers</param>
    public static IReadOnlyList<CompilationDiagnostic> Inspect(SyntaxNode root, IReadOnlySet<string>? declared = null, bool connectivity = true)
        => SyntaxGuard.Inspect(root, declared, connectivity);

    /// <summary>
    /// Inspects what needs the compiler to tell: a connection made without
    /// naming its type, a task waited for rather than awaited, a context of
    /// Entity Framework that is not on the lambda's connection - and, where
    /// the lambda may not connect, what would fetch from another server on
    /// its behalf.
    /// </summary>
    /// <param name="connectivity">Whether the lambda may connect to other servers</param>
    public static IReadOnlyList<CompilationDiagnostic> InspectCompilation(Microsoft.CodeAnalysis.Compilation compilation, bool connectivity)
        => [.. DatabaseGuard.InspectConstruction(compilation), .. WaitingGuard.Inspect(compilation),
            .. DatabaseGuard.InspectEntityFramework(compilation),
            .. (connectivity ? [] : ConnectivityGuard.Inspect(compilation))];

    /// <summary>
    /// Whether the code of a version reaches for what connects to other
    /// servers, as far as what is written tells - for the overview of a
    /// version, not a check.
    /// </summary>
    public static bool Connects(IEnumerable<LambdaFile> files) => ConnectivityGuard.Connects(files);

    #endregion

}
