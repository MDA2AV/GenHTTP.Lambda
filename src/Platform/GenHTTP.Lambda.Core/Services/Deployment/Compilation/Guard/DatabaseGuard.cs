using GenHTTP.Lambda.Services.Deployment.Model;

using Microsoft.CodeAnalysis;
using Microsoft.CodeAnalysis.CSharp;
using Microsoft.CodeAnalysis.CSharp.Syntax;

namespace GenHTTP.Lambda.Services.Deployment.Compilation;

/// <summary>
/// The pass of the code guard that holds a lambda to the database it is
/// handed: no connection of its own, no context of Entity Framework on
/// anything but that connection, and no schema but its migrations.
/// </summary>
/// <remarks>
/// A database is a file, so it is held to the same rule as the others: a
/// lambda uses the connection <c>Database.GetConnectionAsync()</c> hands it
/// and makes none of its own - nor points one at another file, nor loads
/// native code into one. The names that would do that are refused as what is
/// written is read (<see cref="SyntaxGuard"/>); making a connection is refused
/// here (<see cref="InspectConstruction"/>), which needs the compiler to tell
/// what a target-typed <c>new()</c> makes. Entity Framework Core works on that
/// same connection: its public surface is there, its internals - where a
/// context's services and options could be pointed at another file - are not,
/// and <see cref="InspectEntityFramework"/> refuses a context configured with
/// anything but a connection.
/// </remarks>
internal static class DatabaseGuard
{

    /// <summary>
    /// What a lambda is told that configures a context with anything but a connection.
    /// </summary>
    internal const string ContextMessage =
        "A lambda's DbContext works on the connection Database.GetConnectionAsync() opens: options.UseDatabase(connection), " +
        "with the connection handed to the context from outside it - new Records(await Database.GetConnectionAsync()). A connection string would open a database of its own.";

    /// <summary>
    /// What a lambda is told that asks Entity Framework for its schema.
    /// </summary>
    internal const string SchemaMessage =
        "A lambda's schema is SQL migrations shipped in resources/migrations/ and applied by Evolve as it starts, not Entity Framework's EnsureCreated, EnsureDeleted or Migrate: " +
        "add the next file (V2__Add_due_date.sql) and map the context onto the tables it makes.";

    /// <summary>
    /// The names of what is refused about Entity Framework, and so are bound to see whether they are its.
    /// </summary>
    private static readonly HashSet<string> EntityFrameworkNames = new(StringComparer.Ordinal)
    {
        "UseSqlite", "EnsureCreated", "EnsureCreatedAsync", "EnsureDeleted", "EnsureDeletedAsync", "Migrate", "MigrateAsync"
    };

    #region Functionality

    /// <summary>
    /// Refuses code that makes a database connection of its own: with
    /// <c>new SqliteConnection(...)</c> or any other connection, with a
    /// target-typed <c>new(...)</c>, or through a class of its own derived
    /// from one.
    /// </summary>
    /// <remarks>
    /// Asked of the compilation rather than of the text, because
    /// <c>SqliteConnection connection = new("Data Source=/data/lambda.db");</c>
    /// names no type where the connection is made, and an alias or a derived
    /// class names another one. Every connection derives from
    /// <c>DbConnection</c>, whichever client library the lambda was handed.
    /// Only the object creations are bound, and only in files that have any -
    /// the rest is what the compiler binds anyway.
    /// </remarks>
    internal static IReadOnlyList<CompilationDiagnostic> InspectConstruction(Microsoft.CodeAnalysis.Compilation compilation)
    {
        var connection = compilation.GetTypeByMetadataName("System.Data.Common.DbConnection");

        if (connection == null)
        {
            return [];
        }

        var findings = new List<CompilationDiagnostic>();

        foreach (var tree in compilation.SyntaxTrees)
        {
            SemanticModel? model = null;

            foreach (var node in tree.GetRoot().DescendantNodes())
            {
                INamedTypeSymbol? type = node switch
                {
                    BaseObjectCreationExpressionSyntax creation => (model ??= compilation.GetSemanticModel(tree)).GetTypeInfo(creation).Type as INamedTypeSymbol,
                    ClassDeclarationSyntax { BaseList: not null } declaration => (model ??= compilation.GetSemanticModel(tree)).GetDeclaredSymbol(declaration)?.BaseType,
                    _ => null
                };

                for (var current = type; current != null; current = current.BaseType)
                {
                    if (SymbolEqualityComparer.Default.Equals(current, connection))
                    {
                        var span = node.GetLocation().GetMappedLineSpan();

                        findings.Add(new CompilationDiagnostic("Error", "LAMBDA0001",
                            "A lambda does not make database connections of its own: Database.GetConnectionAsync() opens one to the lambda's own database.",
                            span.StartLinePosition.Line + 1, span.StartLinePosition.Character + 1, span.HasMappedPath ? span.Path : null));

                        break;
                    }
                }
            }
        }

        return findings;
    }

    /// <summary>
    /// Refuses a context that is not on the lambda's connection, and the ways
    /// Entity Framework would make or drop the schema itself.
    /// </summary>
    /// <remarks>
    /// <c>UseSqlite</c> with a connection string, or with nothing and the
    /// string set later, has Entity Framework open a connection of its own -
    /// to whatever file the string names, and without what the platform does
    /// to the connections it hands out. Only the overloads that take a
    /// connection are left, and the only connection a lambda has is its own.
    ///
    /// The schema belongs to Evolve: <c>EnsureDeleted</c> deletes the file
    /// behind the connection, which only the owner does, by switching the
    /// database off; <c>EnsureCreated</c> and <c>Migrate</c> make tables
    /// Evolve knows nothing about, and the next migration then fails on them.
    ///
    /// Asked of the compilation, since Evolve's own <c>Migrate()</c> is the
    /// very thing a lambda is meant to call - only Entity Framework's is
    /// refused. Only the names in question are bound.
    /// </remarks>
    internal static IReadOnlyList<CompilationDiagnostic> InspectEntityFramework(Microsoft.CodeAnalysis.Compilation compilation)
    {
        var connection = compilation.GetTypeByMetadataName("System.Data.Common.DbConnection");

        var findings = new List<CompilationDiagnostic>();

        foreach (var tree in compilation.SyntaxTrees)
        {
            SemanticModel? model = null;

            foreach (var name in tree.GetRoot().DescendantNodes().OfType<SimpleNameSyntax>())
            {
                if (!EntityFrameworkNames.Contains(name.Identifier.ValueText))
                {
                    continue;
                }

                // what does not bind does not compile either, and says so itself
                if ((model ??= compilation.GetSemanticModel(tree)).GetSymbolInfo(name).Symbol is not IMethodSymbol method
                    || method.ContainingNamespace?.ToDisplayString().StartsWith("Microsoft.EntityFrameworkCore", StringComparison.Ordinal) != true)
                {
                    continue;
                }

                var message = method.Name == "UseSqlite"
                    ? method.Parameters.Any(p => SymbolEqualityComparer.Default.Equals(p.Type, connection)) ? null : ContextMessage
                    : SchemaMessage;

                if (message != null)
                {
                    var span = name.GetLocation().GetMappedLineSpan();

                    findings.Add(new CompilationDiagnostic("Error", "LAMBDA0001", message,
                                                           span.StartLinePosition.Line + 1, span.StartLinePosition.Character + 1,
                                                           span.HasMappedPath ? span.Path : null));
                }
            }
        }

        return findings;
    }

    #endregion

}
