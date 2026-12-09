using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage.ValueConversion;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Entity framework access to the platform's store of the lambdas' meta data,
/// in whichever database the installation keeps it. The schema itself is
/// maintained by Evolve, see <see cref="Migrator" />.
/// </summary>
public sealed class LambdaDbContext(DbContextOptions<LambdaDbContext> options) : DbContext(options)
{

    public DbSet<LambdaEntity> Lambdas => Set<LambdaEntity>();

    public DbSet<DeploymentEntity> Deployments => Set<DeploymentEntity>();

    public DbSet<EventEntity> Events => Set<EventEntity>();

    public DbSet<ActivationEntity> Activations => Set<ActivationEntity>();

    public DbSet<ShowcaseEntity> Showcases => Set<ShowcaseEntity>();

    public DbSet<SourceEntity> Sources => Set<SourceEntity>();

    public DbSet<SettingEntity> Settings => Set<SettingEntity>();

    public DbSet<DataStoreEntity> DataStores => Set<DataStoreEntity>();

    public DbSet<FeatureEntity> Features => Set<FeatureEntity>();

    public DbSet<SecretEntity> Secrets => Set<SecretEntity>();

    public DbSet<EditorAddressEntity> EditorAddresses => Set<EditorAddressEntity>();

    public DbSet<AddressBlockEntity> AddressBlocks => Set<AddressBlockEntity>();

    public DbSet<BrandingPictureEntity> BrandingPictures => Set<BrandingPictureEntity>();

    public DbSet<QuietHoursEntity> QuietHours => Set<QuietHoursEntity>();

    public DbSet<DatabaseOptimizationEntity> DatabaseOptimizations => Set<DatabaseOptimizationEntity>();

    public DbSet<BlobEntity> Blobs => Set<BlobEntity>();

    public DbSet<AgentTicketEntity> AgentTickets => Set<AgentTicketEntity>();

    public DbSet<SharedFileEntity> SharedFiles => Set<SharedFileEntity>();

    public DbSet<AgentRunEntity> AgentRuns => Set<AgentRunEntity>();

    public DbSet<AgentRunEventEntity> AgentRunEvents => Set<AgentRunEventEntity>();

    public DbSet<AgentFileEntity> AgentFiles => Set<AgentFileEntity>();

    /// <summary>
    /// Every date is written in UTC, and read back as UTC.
    /// </summary>
    /// <remarks>
    /// SQLite keeps a date as text and forgets which zone it was in, so it
    /// came back unspecified and went out as JSON without a zone - which a
    /// browser reads as its own local time, and a version saved a minute ago
    /// in Vienna was shown as two hours old. Written as UTC as well, since
    /// PostgreSQL keeps a time with its zone and refuses one that has none;
    /// SQLite writes the same text either way.
    /// </remarks>
    protected override void ConfigureConventions(ModelConfigurationBuilder builder)
    {
        builder.Properties<DateTime>().HaveConversion<UtcConverter>();
        builder.Properties<DateTime?>().HaveConversion<NullableUtcConverter>();
    }

    private sealed class UtcConverter() : ValueConverter<DateTime, DateTime>(
        value => DateTime.SpecifyKind(value, DateTimeKind.Utc),
        value => DateTime.SpecifyKind(value, DateTimeKind.Utc));

    private sealed class NullableUtcConverter() : ValueConverter<DateTime?, DateTime?>(
        value => value.HasValue ? DateTime.SpecifyKind(value.Value, DateTimeKind.Utc) : null,
        value => value.HasValue ? DateTime.SpecifyKind(value.Value, DateTimeKind.Utc) : null);

    /// <remarks>
    /// Each table is mapped by a configuration of its own in <c>Data/Mappings</c>
    /// (<see cref="LambdaMapping"/> and the others), found in this assembly - so
    /// a new table is a new entity and its mapping beside the others, rather
    /// than more lines in a method that maps all of them.
    /// </remarks>
    protected override void OnModelCreating(ModelBuilder builder) => builder.ApplyConfigurationsFromAssembly(typeof(LambdaDbContext).Assembly);

}
