using GenHTTP.Lambda.Services.Deployment.Model;

using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The pass of the code guard that reads what is written, before anything is
/// compiled: the names and namespaces a lambda may not use - and, where it may
/// not connect to other servers, those that connect (see <see cref="ConnectivityGuard"/>).
/// </summary>
/// <remarks>
/// It reads the text rather than what it means, so a name somebody declares
/// is theirs, and a banned name read off an object is let through only where
/// it cannot be the type. What only the compiler can tell - what a
/// target-typed <c>new()</c> makes, which overload a call binds to - is asked
/// of the compilation by the other passes.
/// </remarks>
internal static class SyntaxGuard
{

    /// <summary>
    /// Names that must not appear anywhere in a snippet, neither as a type nor
    /// as a member. Grouped by the reason they are on the list.
    /// </summary>
    private static readonly Dictionary<string, string> BannedNames = Build();

    private static readonly HashSet<string> BannedNamespaces = new(StringComparer.Ordinal)
    {
        "System.Diagnostics",
        "System.Reflection",
        "System.Runtime.CompilerServices",
        "System.Runtime.InteropServices",
        "System.Runtime.Loader",
        "System.Security",
        "System.Linq.Expressions",
        "Microsoft.CodeAnalysis",
        "Microsoft.Data",
        "Microsoft.EntityFrameworkCore",
        "Microsoft.Extensions.DependencyInjection",
        "Microsoft.Win32",
        "SQLitePCL",
        "GenHTTP.Lambda",
        "GenHTTP.Engine",
        "GenHTTP.Modules.DependencyInjection",
        "GenHTTP.Modules.ReverseProxy"
    };

    /// <summary>
    /// Namespaces inside a banned one that a lambda may use all the same.
    /// </summary>
    /// <remarks>
    /// Only the namespace itself and not what is below it: hashing a password
    /// or making a token is something every lambda with accounts has to do,
    /// while System.Security.Cryptography.X509Certificates reads the stores of
    /// the host. The types in here that reach the host are banned by name.
    /// Microsoft.Data.Sqlite is what lambdas on SQLite were written against
    /// before they were handed a DbConnection, and is there for them where
    /// SQLite keeps the database; what in it would open another database is
    /// banned by name as well.
    ///
    /// Entity Framework Core is the namespace a context, its sets and its
    /// queries are written in, and the three below it that describing a
    /// model takes: its builders, a converter for a value SQLite has no type
    /// for, and the entries of the change tracker. Its Infrastructure,
    /// Storage, Internal and the rest stay out - that is where the services
    /// and the options of a context are, and with them another connection.
    /// </remarks>
    private static readonly HashSet<string> AllowedNamespaces = new(StringComparer.Ordinal)
    {
        "System.Security.Cryptography",
        "Microsoft.Data.Sqlite",
        "Microsoft.EntityFrameworkCore",
        "Microsoft.EntityFrameworkCore.ChangeTracking",
        "Microsoft.EntityFrameworkCore.Metadata.Builders",
        "Microsoft.EntityFrameworkCore.Storage.ValueConversion"
    };

    /// <summary>
    /// The namespaces directly inside an allowed one, by their full names.
    /// </summary>
    /// <remarks>
    /// What follows an allowed namespace in a name is one of its types or a
    /// namespace inside it, and the text does not say which:
    /// <c>Microsoft.EntityFrameworkCore.DbContext</c> is written exactly like
    /// <c>Microsoft.EntityFrameworkCore.Infrastructure</c>. The references a
    /// lambda is compiled against do say, so they are asked once.
    /// </remarks>
    private static readonly Lazy<HashSet<string>> Nested = new(FindNested, LazyThreadSafetyMode.ExecutionAndPublication);

    /// <summary>
    /// The namespaces a banned type can be reached through, so a name written
    /// after one of them is still read as that type.
    /// </summary>
    private static readonly HashSet<string> BannedRoots = new(StringComparer.Ordinal)
    {
        "System", "Microsoft", "global"
    };

    /// <summary>
    /// Banned names that are types only, and so mean nothing as a member.
    /// </summary>
    /// <remarks>
    /// Kept short on purpose, and grown only when something a lambda has a
    /// real reason to write turns out to be refused. Every entry here is a
    /// name that cannot reach anything on its own: reading <c>.Path</c> off an
    /// object gives whatever that object calls its path.
    /// </remarks>
    private static readonly HashSet<string> HarmlessMembers = new(StringComparer.Ordinal)
    {
        "Path"
    };

    #region Functionality

    /// <summary>
    /// Whether the given name would be rejected in a snippet. Used to keep the
    /// suggestions of the editor in sync with what the guard allows.
    /// </summary>
    internal static bool IsBanned(string name) => BannedNames.ContainsKey(name);

    /// <summary>
    /// Inspects the parsed snippet and returns a message for every rule it breaks.
    /// </summary>
    /// <param name="connectivity">Whether the lambda may connect to other servers</param>
    internal static IReadOnlyList<CompilationDiagnostic> Inspect(SyntaxNode root, IReadOnlySet<string>? declared = null, bool connectivity = true)
    {
        var findings = new List<CompilationDiagnostic>();

        declared ??= Declared(root);

        foreach (var node in root.DescendantNodesAndSelf())
        {
            switch (node)
            {
                case UsingDirectiveSyntax @using when @using.Name != null:
                    CheckNamespace(@using.Name.ToString(), @using.GetLocation(), findings, connectivity);
                    break;

                case QualifiedNameSyntax qualified when qualified.Parent is not QualifiedNameSyntax:
                    CheckNamespace(qualified.ToString(), qualified.GetLocation(), findings, connectivity);
                    break;

                case MemberAccessExpressionSyntax access when access.Parent is not MemberAccessExpressionSyntax && Chain(access) is { } chain:
                    CheckChain(chain, access.GetLocation(), findings, connectivity);
                    break;

                case IdentifierNameSyntax identifier
                    when !IsHarmlessMember(identifier) && !declared.Contains(identifier.Identifier.ValueText):
                    CheckName(identifier.Identifier.ValueText, identifier.GetLocation(), findings);

                    if (!connectivity && !IsMember(identifier))
                    {
                        CheckConnectivity(identifier.Identifier.ValueText, identifier.GetLocation(), findings);
                    }
                    break;

                case GenericNameSyntax generic when !declared.Contains(generic.Identifier.ValueText):
                    CheckName(generic.Identifier.ValueText, generic.GetLocation(), findings);
                    break;
            }
        }

        foreach (var trivia in root.DescendantTrivia())
        {
            if (trivia.IsKind(SyntaxKind.LineDirectiveTrivia) || trivia.IsKind(SyntaxKind.PragmaWarningDirectiveTrivia))
            {
                findings.Add(Reject("Preprocessor directives that change diagnostics are not allowed.", trivia.GetLocation()));
            }
        }

        return findings;
    }

    private static HashSet<string> FindNested()
    {
        var global = CSharpCompilation.Create("namespaces", references: ReferenceProvider.Resolve()).GlobalNamespace;

        var nested = new HashSet<string>(StringComparer.Ordinal);

        foreach (var allowed in AllowedNamespaces)
        {
            INamespaceSymbol? space = global;

            foreach (var part in allowed.Split('.'))
            {
                space = space?.GetNamespaceMembers().FirstOrDefault(n => n.Name == part);
            }

            foreach (var inner in space?.GetNamespaceMembers() ?? [])
            {
                nested.Add($"{allowed}.{inner.Name}");
            }
        }

        return nested;
    }

    private static void CheckNamespace(string name, Location location, List<CompilationDiagnostic> findings, bool connectivity = true)
    {
        // global::System.Reflection is System.Reflection, and the arguments
        // of a generic type are names of their own, checked where they stand
        name = Plain(name);

        if (AllowedNamespaces.Contains(name) || AllowedNamespaces.Any(a => IsTypeOf(name, a)))
        {
            return;
        }

        foreach (var banned in BannedNamespaces)
        {
            if (name.Equals(banned, StringComparison.Ordinal) || name.StartsWith(banned + ".", StringComparison.Ordinal))
            {
                findings.Add(Reject($"'{Refused(name, banned)}' is not available inside a lambda.", location));
                return;
            }
        }

        if (!connectivity && ConnectivityGuard.NamespaceOf(name) is { } connecting && !ConnectivityGuard.NamesConnecting(name))
        {
            findings.Add(Reject($"'{connecting}' connects to other servers, {ConnectivityGuard.Message}", location, ConnectivityGuard.Id));
        }
    }

    /// <summary>
    /// The namespace to name when refusing one: the banned one, or - below a
    /// namespace that is allowed - the one inside it the name went on into,
    /// so a refused Microsoft.EntityFrameworkCore.Infrastructure does not
    /// read as if Entity Framework were refused altogether.
    /// </summary>
    private static string Refused(string name, string banned)
    {
        var allowed = AllowedNamespaces.Where(a => name.StartsWith(a + ".", StringComparison.Ordinal)).MaxBy(a => a.Length);

        return allowed == null ? banned : $"{allowed}.{name[(allowed.Length + 1)..].Split('.')[0]}";
    }

    /// <summary>
    /// Checks a name written out in full where an expression goes, such as
    /// <c>System.Linq.Expressions.Expression.Constant(1)</c>.
    /// </summary>
    /// <remarks>
    /// A type named in a declaration is a qualified name, which the check
    /// above reads; the same name in an expression is a chain of member
    /// accesses, and a banned namespace written out there used to go through.
    /// A chain is refused when it starts with a banned namespace - unless it
    /// goes on into an allowed one, the banned one itself or one inside it,
    /// and from there into one of its types rather than a namespace below it.
    /// </remarks>
    private static void CheckChain(string chain, Location location, List<CompilationDiagnostic> findings, bool connectivity = true)
    {
        var banned = BannedNamespaces.Where(b => chain.StartsWith(b + ".", StringComparison.Ordinal)).MaxBy(b => b.Length);

        if (banned == null)
        {
            if (!connectivity && ConnectivityGuard.NamespaceOf(chain) is { } connecting && !ConnectivityGuard.NamesConnecting(chain))
            {
                findings.Add(Reject($"'{connecting}' connects to other servers, {ConnectivityGuard.Message}", location, ConnectivityGuard.Id));
            }

            return;
        }

        var allowed = AllowedNamespaces.Where(a => a.Length >= banned.Length && chain.StartsWith(a + ".", StringComparison.Ordinal)).MaxBy(a => a.Length);

        if (allowed != null && !Nested.Value.Contains($"{allowed}.{chain[(allowed.Length + 1)..].Split('.')[0]}"))
        {
            return;
        }

        findings.Add(Reject($"'{Refused(chain, banned)}' is not available inside a lambda.", location));
    }

    /// <summary>
    /// The names of a chain of member accesses from its start, joined by dots,
    /// or nothing where it does not start with a plain name.
    /// </summary>
    private static string? Chain(MemberAccessExpressionSyntax access)
    {
        var names = new List<string>();

        ExpressionSyntax current = access;

        while (current is MemberAccessExpressionSyntax member)
        {
            names.Add(member.Name.Identifier.ValueText);

            current = member.Expression;
        }

        switch (current)
        {
            case IdentifierNameSyntax start:
                names.Add(start.Identifier.ValueText);
                break;
            case AliasQualifiedNameSyntax global:
                names.Add(global.Name.Identifier.ValueText);
                break;
            default:
                return null;
        }

        names.Reverse();

        return string.Join('.', names);
    }

    /// <summary>
    /// Whether a qualified name is a type directly inside the given namespace
    /// - one segment more, and not a namespace below it.
    /// </summary>
    private static bool IsTypeOf(string name, string space)
    {
        if (!name.StartsWith(space + ".", StringComparison.Ordinal))
        {
            return false;
        }

        var rest = name[(space.Length + 1)..];

        return !rest.Contains('.') && !Nested.Value.Contains(name);
    }

    /// <summary>
    /// A qualified name as the namespaces read it: without <c>global::</c> in
    /// front and without the arguments of a generic type at its end.
    /// </summary>
    private static string Plain(string name)
    {
        if (name.StartsWith("global::", StringComparison.Ordinal))
        {
            name = name["global::".Length..];
        }

        var generic = name.IndexOf('<');

        return generic < 0 ? name : name[..generic];
    }

    /// <summary>
    /// Every name the code declares for itself.
    /// </summary>
    /// <remarks>
    /// A name somebody declares is theirs, whatever it is called. A helper
    /// named File shadows nothing dangerous - a call to it reaches their
    /// method, and the type of the same name is still out of reach through
    /// its namespace, which is checked separately. Refusing it was refusing
    /// somebody their own code because of what it was called.
    /// </remarks>
    internal static HashSet<string> Declared(SyntaxNode root)
    {
        var names = new HashSet<string>(StringComparer.Ordinal);

        foreach (var node in root.DescendantNodesAndSelf())
        {
            switch (node)
            {
                case BaseTypeDeclarationSyntax type:
                    names.Add(type.Identifier.ValueText);
                    break;

                case DelegateDeclarationSyntax @delegate:
                    names.Add(@delegate.Identifier.ValueText);
                    break;

                case MethodDeclarationSyntax method:
                    names.Add(method.Identifier.ValueText);
                    break;

                case LocalFunctionStatementSyntax function:
                    names.Add(function.Identifier.ValueText);
                    break;

                case PropertyDeclarationSyntax property:
                    names.Add(property.Identifier.ValueText);
                    break;

                case VariableDeclaratorSyntax variable:
                    names.Add(variable.Identifier.ValueText);
                    break;

                case ParameterSyntax parameter:
                    names.Add(parameter.Identifier.ValueText);
                    break;
            }
        }

        return names;
    }

    /// <summary>
    /// Whether this occurrence of a banned name is harmless: a member read off
    /// some object rather than the type of the same name.
    /// </summary>
    /// <remarks>
    /// This reads what was written rather than what it means, so
    /// <c>request.Header.Path</c> looked exactly like <c>System.IO.Path</c>
    /// and was refused - a name a handler has every reason to ask for.
    ///
    /// Only the names in <see cref="HarmlessMembers" /> are let through this
    /// way, and only where the left of the dot is an expression rather than a
    /// namespace. It cannot be every banned name: <c>Assembly</c> is a type
    /// and also the property that <c>typeof(x).Assembly</c> reaches reflection
    /// through, so letting members past wholesale would open the door this is
    /// here to hold shut.
    /// </remarks>
    private static bool IsHarmlessMember(IdentifierNameSyntax identifier)
    {
        if (!HarmlessMembers.Contains(identifier.Identifier.ValueText))
        {
            return false;
        }

        if (identifier.Parent is not MemberAccessExpressionSyntax access || access.Name != identifier)
        {
            return false;
        }

        var root = access.Expression;

        while (root is MemberAccessExpressionSyntax inner)
        {
            root = inner.Expression;
        }

        // a chain rooted in a namespace is a type being named, not a member
        return root is not IdentifierNameSyntax start || !BannedRoots.Contains(start.Identifier.ValueText);
    }

    /// <summary>
    /// Whether a name is read off an expression - <c>connection.Ping</c> -
    /// rather than naming a type, written alone or after its namespace.
    /// </summary>
    private static bool IsMember(IdentifierNameSyntax identifier)
    {
        if (identifier.Parent is MemberBindingExpressionSyntax)
        {
            return true;
        }

        if (identifier.Parent is not MemberAccessExpressionSyntax access || access.Name != identifier)
        {
            return false;
        }

        var root = access.Expression;

        while (root is MemberAccessExpressionSyntax inner)
        {
            root = inner.Expression;
        }

        return root is not IdentifierNameSyntax start || !BannedRoots.Contains(start.Identifier.ValueText);
    }

    private static void CheckConnectivity(string name, Location location, List<CompilationDiagnostic> findings)
    {
        if (ConnectivityGuard.IsConnecting(name))
        {
            findings.Add(Reject($"'{name}' connects to other servers, {ConnectivityGuard.Message}", location, ConnectivityGuard.Id));
        }
    }

    private static void CheckName(string name, Location location, List<CompilationDiagnostic> findings)
    {
        if (BannedNames.TryGetValue(name, out var reason))
        {
            findings.Add(Reject($"'{name}' is not available inside a lambda ({reason}).", location));
            return;
        }

        // the generated scaffolding around the snippet uses this prefix
        if (name.StartsWith("__", StringComparison.Ordinal))
        {
            findings.Add(Reject($"'{name}' is reserved, names must not start with a double underscore.", location));
        }
    }

    private static CompilationDiagnostic Reject(string message, Location location, string id = "LAMBDA0001")
    {
        var position = location.GetLineSpan().StartLinePosition;

        return new CompilationDiagnostic("Error", id, message, position.Line + 1, position.Character + 1);
    }

    private static Dictionary<string, string> Build()
    {
        var banned = new Dictionary<string, string>(StringComparer.Ordinal);

        Add("use the Workspace object for storage", "File", "FileInfo", "Directory", "DirectoryInfo", "DriveInfo",
            "Path", "FileStream", "FileSystemInfo", "FileSystemWatcher", "IsolatedStorageFile");

        Add("processes and the host environment are off limits", "Process", "ProcessStartInfo", "Environment",
            "AppDomain", "AppContext", "Registry", "EventLog", "Debugger");

        Add("reflection is disabled", "Assembly", "AssemblyName", "AssemblyLoadContext", "Activator", "BindingFlags",
            "MethodInfo", "FieldInfo", "PropertyInfo", "ConstructorInfo", "MemberInfo", "TypeInfo", "Module",
            "GetType", "GetTypeInfo", "GetMethod", "GetMethods", "GetField", "GetFields", "GetProperty",
            "GetProperties", "GetConstructor", "GetConstructors", "GetMember", "GetMembers", "InvokeMember",
            "CreateInstance", "CreateDelegate", "DynamicInvoke", "TypeDescriptor");

        // the connection Database.GetConnectionAsync() hands out is the only one: these
        // would make another, point one at another file or database - which
        // ChangeDatabase does on a server, as the lambda's own role - or load
        // native code into it
        Add("use Database.GetConnectionAsync() for the lambda's own database", "ConnectionString", "SqliteConnectionStringBuilder",
            "SqliteFactory", "DbProviderFactories", "DbProviderFactory", "DbDataSource", "CreateDataSource", "LoadExtension",
            "EnableExtensions", "ClearPool", "ClearAllPools", "GetConnectionString", "SetConnectionString", "ChangeDatabase");

        // dynamic binds members at runtime, by the type an object turns out to
        // have - which is everything this guard reads the code for, skipped
        Add("binding at runtime goes around what a lambda may name", "dynamic");

        Add("native interop is disabled", "Marshal", "NativeLibrary", "NativeMemory", "GCHandle", "SafeHandle",
            "DllImport", "DllImportAttribute", "LibraryImport", "LibraryImportAttribute", "UnmanagedCallersOnly");

        Add("runtime internals are off limits", "GC", "RuntimeHelpers", "Thread", "ThreadPool", "Unsafe");

        // these all accept a plain path and would hand out a resource tree pointing
        // anywhere on the host - Listing, StaticWebsite and SinglePageApplication only
        // accept a tree and therefore stay available
        // Assets is no longer among these: a lambda ships its own resources
        // now, and Resources.Tree() is the thing it reaches them with
        Add("use Workspace.Tree() or Resources.Tree() to serve files", "FromFile", "FromDirectory", "FromWeb", "FromAssembly");

        Add("outbound proxying is disabled", "Proxy", "ReverseProxy");

        // cryptography is available, its ways into the certificates and key
        // containers of the host are not - several take a path or a store
        Add("certificates and key stores of the host are off limits", "X509Store", "X509Certificate", "X509Certificate2",
            "X509Certificate2Collection", "X509CertificateLoader", "X509Chain", "CspParameters", "CngKey", "CngProvider");

        return banned;

        void Add(string reason, params string[] names)
        {
            foreach (var name in names)
            {
                banned[name] = reason;
            }
        }
    }

    #endregion

}
