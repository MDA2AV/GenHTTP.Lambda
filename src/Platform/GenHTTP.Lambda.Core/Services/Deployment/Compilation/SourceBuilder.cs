using System.Text;

using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;
using Microsoft.CodeAnalysis.Text;

using GenHTTP.Lambda.Integrations.Databases;

namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// Turns the snippet a user wrote into a compilable file.
/// </summary>
/// <remarks>
/// The snippet is parsed as a script, which lets people mix statements with
/// record and class declarations. Statements move into the body of the entry
/// method, declared types move next to it, and <c>#line</c> directives keep
/// every compiler message pointing at the line the user actually wrote.
/// Everything lands in a namespace of its own: GenHTTP generates invocation
/// code that refers to the types of a handler by their full name, and two
/// lambdas both declaring a <c>Book</c> must not collide there.
///
/// What is generated beside the code - the classes a lambda reaches its
/// workspace, resources, secrets and database through - is a scaffold each
/// (<see cref="WorkspaceScaffold"/>, <see cref="ResourceScaffold"/>,
/// <see cref="SecretScaffold"/>, <see cref="DatabaseScaffold"/>,
/// <see cref="ContextScaffold"/>). The names they are generated with, which
/// the platform fills their fields by once the lambda is loaded, are here.
/// </remarks>
internal static class SourceBuilder
{

    internal const string UserFile = "lambda.cs";

    internal const string GeneratedFile = "generated.cs";

    internal const string EntryType = "__GenHttpLambda";

    internal const string EntryMethod = "BuildAsync";

    internal const string WorkspaceType = "__LambdaWorkspace";

    internal const string ResourceType = "__LambdaResources";

    internal const string SecretType = "__LambdaSecrets";

    internal const string DatabaseType = "__LambdaDatabase";

    /// <summary>
    /// The field of the generated secrets and database classes the platform
    /// puts the function they read with into, once the lambda is loaded: the
    /// plain call, which code written before the awaited one makes.
    /// </summary>
    internal const string SecretSource = "_source";

    /// <summary>
    /// The field of the generated secrets and database classes the platform
    /// puts the awaited function they read with into.
    /// </summary>
    internal const string AsyncSource = "_sourceAsync";

    /// <summary>
    /// The field of the generated scope the platform puts what configures a
    /// context of Entity Framework on the lambda's connection into, once the
    /// lambda is loaded - what <c>UseDatabase</c> calls.
    /// </summary>
    internal const string ContextSource = "_context";

    /// <summary>
    /// The fields of the generated workspace class the platform puts the
    /// functions it works through into, once the lambda is loaded - one per
    /// thing its code can do with its files, awaited and plain, as
    /// <see cref="Services.Workspace.WorkspaceBinding"/> has them.
    /// </summary>
    internal static class WorkspaceFields
    {
        internal const string Exists = "_exists";
        internal const string Read = "_read";
        internal const string Write = "_write";
        internal const string Delete = "_delete";
        internal const string List = "_list";
        internal const string Folders = "_folders";
        internal const string CreateFolder = "_createFolder";
        internal const string Tree = "_tree";
        internal const string ExistsAsync = "_existsAsync";
        internal const string ReadAsync = "_readAsync";
        internal const string WriteAsync = "_writeAsync";
        internal const string DeleteAsync = "_deleteAsync";
        internal const string ListAsync = "_listAsync";
        internal const string FoldersAsync = "_foldersAsync";
        internal const string CreateFolderAsync = "_createFolderAsync";
    }

    /// <summary>
    /// Holds what every file of a lambda may name without qualifying it.
    /// </summary>
    /// <remarks>
    /// Imported into every file with a using static, so Workspace means the
    /// same thing in a type in Store.cs as it does in the top-level code of
    /// lambda.cs - it used to exist only there, and the first thing an agent
    /// writes is a store class in a file of its own that calls Workspace and
    /// fails to compile. Resources is here too; Assets, its name before, stays
    /// out: GenHTTP.Modules.Files, which every lambda imports, has a type of
    /// that name, and a using static member and an imported type sharing a
    /// name is an ambiguity the compiler refuses.
    ///
    /// A type of the author's own of one of these names is found before them,
    /// since what a namespace declares comes before what is imported into it:
    /// code written while the platform did not have the name goes on meaning
    /// what it meant, and its author reaches the platform's through
    /// <c>LambdaEnvironment</c>.
    /// </remarks>
    internal const string ScopeType = "__LambdaScope";

    internal static CSharpParseOptions ScriptOptions { get; } = new(LanguageVersion.Latest, DocumentationMode.None, SourceCodeKind.Script);

    internal static CSharpParseOptions RegularOptions { get; } = new(LanguageVersion.Latest, DocumentationMode.None);

    #region Functionality

    /// <summary>
    /// Parses the snippet the way the user wrote it, so diagnostics and the
    /// code guard can work on the original line numbers.
    /// </summary>
    internal static SyntaxTree ParseSnippet(string code) => CSharpSyntaxTree.ParseText(code, ScriptOptions, UserFile);

    /// <summary>
    /// Parses a file that is not the snippet: ordinary C#, holding types.
    /// </summary>
    internal static SyntaxTree ParseFile(string code, string name) => CSharpSyntaxTree.ParseText(code, RegularOptions, name);

    /// <summary>
    /// Puts one of the other files into the namespace the snippet lives in, so
    /// its types are reachable from the snippet without a using.
    /// </summary>
    /// <remarks>
    /// The imports every lambda gets are repeated here rather than made global:
    /// a global using would have to be emitted once, and each file is its own
    /// compilation unit so there is no single place that is. Line directives
    /// carry the file's own name, which is what a diagnostic then reports.
    /// </remarks>
    internal static SyntaxTree WrapFile(SyntaxTree file, string scope, string name, DatabaseBinding binding)
    {
        var root = (CompilationUnitSyntax)file.GetRoot();

        var text = file.GetText();

        var builder = new StringBuilder();

        foreach (var import in ModuleCatalog.ImportsFor(binding))
        {
            builder.AppendLine($"using {import};");
        }

        foreach (var import in root.Usings)
        {
            builder.AppendLine(import.NormalizeWhitespace().ToFullString());
        }

        builder.AppendLine($"using static {scope}.{ScopeType};");

        builder.AppendLine();
        builder.AppendLine($"namespace {scope};");
        builder.AppendLine();

        foreach (var member in root.Members)
        {
            AppendFrom(builder, text, member, name);
        }

        builder.AppendLine("#line default");

        return CSharpSyntaxTree.ParseText(builder.ToString(), RegularOptions, $"{name}.generated.cs");
    }

    /// <summary>
    /// Wraps the parsed snippet into the file that is handed to the compiler.
    /// </summary>
    /// <param name="snippet">The parsed snippet of the user</param>
    /// <param name="resources">The directory this lambda's resources were written to</param>
    /// <param name="scope">The namespace everything generated for this lambda lives in</param>
    /// <param name="binding">How the lambda is bound to its database, which its database integration decides</param>
    /// <param name="enabled">
    /// Whether the lambda has a workspace, which its owner decides. Left out
    /// where nothing is going to run, such as for the editor's questions.
    /// </param>
    internal static SyntaxTree Wrap(SyntaxTree snippet, string resources, string scope, DatabaseBinding binding, bool enabled = true)
    {
        var root = (CompilationUnitSyntax)snippet.GetRoot();

        var text = snippet.GetText();

        var statements = new List<MemberDeclarationSyntax>();
        var types = new List<MemberDeclarationSyntax>();

        foreach (var member in root.Members)
        {
            // types live next to the entry point, everything else (statements,
            // script level fields and methods) becomes part of its body
            (member is BaseTypeDeclarationSyntax or DelegateDeclarationSyntax ? types : statements).Add(member);
        }

        var builder = new StringBuilder();

        foreach (var import in ModuleCatalog.ImportsFor(binding))
        {
            builder.AppendLine($"using {import};");
        }

        foreach (var import in root.Usings)
        {
            builder.AppendLine(import.NormalizeWhitespace().ToFullString());
        }

        // types declared in lambda.cs sit outside the entry class, so they
        // need the import as much as the other files do
        builder.AppendLine($"using static {scope}.{ScopeType};");

        builder.AppendLine();
        builder.AppendLine($"namespace {scope};");
        builder.AppendLine();
        builder.AppendLine("internal static class LambdaEnvironment");
        builder.AppendLine("{");
        builder.AppendLine($"    internal static readonly {WorkspaceType} Workspace = new {WorkspaceType}();");
        builder.AppendLine($"    internal static readonly {ResourceType} Resources = new {ResourceType}({Literal(resources)});");
        // what they were called before, which code written then still says
        builder.AppendLine($"    internal static {ResourceType} Assets => Resources;");
        builder.AppendLine($"    internal static readonly {SecretType} Secret = new {SecretType}();");
        builder.AppendLine($"    internal static readonly {DatabaseType} Database = new {DatabaseType}();");
        builder.AppendLine("}");
        builder.AppendLine();
        builder.AppendLine($"internal static class {ScopeType}");
        builder.AppendLine("{");
        builder.AppendLine($"    internal static {WorkspaceType} Workspace => LambdaEnvironment.Workspace;");
        builder.AppendLine($"    internal static {SecretType} Secret => LambdaEnvironment.Secret;");
        // not members of the entry class like the two before them, only here:
        // a class of the author's own called Database or Resources is common
        // enough, and should mean the same thing in lambda.cs as in every
        // other file - and the same as it did before the platform had either
        builder.AppendLine($"    internal static {DatabaseType} Database => LambdaEnvironment.Database;");
        builder.AppendLine($"    internal static {ResourceType} Resources => LambdaEnvironment.Resources;");
        builder.AppendLine();
        builder.AppendLine(ContextScaffold.Code);
        builder.AppendLine("}");
        builder.AppendLine();
        builder.AppendLine($"internal static class {EntryType}");
        builder.AppendLine("{");
        builder.AppendLine($"    private static {WorkspaceType} Workspace => LambdaEnvironment.Workspace;");
        builder.AppendLine($"    private static {ResourceType} Assets => LambdaEnvironment.Resources;");
        builder.AppendLine($"    private static {SecretType} Secret => LambdaEnvironment.Secret;");
        builder.AppendLine();
        builder.AppendLine($"    internal static async global::System.Threading.Tasks.Task<object> {EntryMethod}()");
        builder.AppendLine("    {");

        foreach (var member in statements)
        {
            Append(builder, text, member);
        }

        builder.AppendLine("#line default");
        builder.AppendLine("    }");
        builder.AppendLine("}");

        foreach (var member in types)
        {
            AppendType(builder, text, member);
        }

        builder.AppendLine("#line default");
        builder.AppendLine();
        builder.AppendLine(WorkspaceScaffold.Code(enabled));
        builder.AppendLine(ResourceScaffold.Code);
        builder.AppendLine(SecretScaffold.Code);
        builder.AppendLine(DatabaseScaffold.Code(binding));

        return CSharpSyntaxTree.ParseText(builder.ToString(), RegularOptions, GeneratedFile);
    }

    /// <summary>
    /// Copies one member over verbatim, prefixed by the line directive that
    /// maps it back onto the snippet.
    /// </summary>
    private static void Append(StringBuilder builder, SourceText text, SyntaxNode member)
        => Append(builder, text, member.Span, text.ToString(member.Span), UserFile);

    /// <summary>
    /// Copies a member of one of the other files over, mapped onto that file.
    /// </summary>
    private static void AppendFrom(StringBuilder builder, SourceText text, SyntaxNode member, string file)
        => Append(builder, text, member.Span, text.ToString(member.Span), file);

    private static void Append(StringBuilder builder, SourceText text, TextSpan span, string content, string file)
    {
        var start = text.Lines.GetLinePosition(span.Start);

        builder.AppendLine($"#line {start.Line + 1} \"{file}\"");

        // the span starts at the first token, so the indentation of the first
        // line has to be restored to keep the columns of the messages correct
        builder.Append(' ', start.Character);
        builder.AppendLine(content);
    }

    /// <summary>
    /// Copies a declared type over, made public on the way.
    /// </summary>
    /// <remarks>
    /// GenHTTP generates invocation code into an assembly of its own, so every
    /// type that shows up in the signature of a handler has to be visible from
    /// the outside. The keyword goes on a line of its own ahead of the line
    /// directive, and a narrower one that is already there is blanked out
    /// rather than removed - both so that the positions the compiler reports
    /// keep matching the snippet character for character.
    /// </remarks>
    private static void AppendType(StringBuilder builder, SourceText text, MemberDeclarationSyntax member)
    {
        var accessibility = member.Modifiers.Where(IsAccessibility).ToList();

        if (accessibility.Any(m => m.IsKind(SyntaxKind.PublicKeyword)))
        {
            Append(builder, text, member);
            return;
        }

        builder.AppendLine("public");

        var span = member.Span;

        var content = text.ToString(span).ToCharArray();

        foreach (var modifier in accessibility)
        {
            for (var i = 0; i < modifier.Span.Length; i++)
            {
                content[modifier.SpanStart - span.Start + i] = ' ';
            }
        }

        Append(builder, text, span, new string(content), UserFile);
    }

    private static bool IsAccessibility(SyntaxToken token) => token.Kind() is SyntaxKind.PublicKeyword
        or SyntaxKind.InternalKeyword or SyntaxKind.PrivateKeyword or SyntaxKind.ProtectedKeyword or SyntaxKind.FileKeyword;

    internal static string Literal(string value) => SyntaxFactory.Literal(value).ToFullString();

    #endregion

}
