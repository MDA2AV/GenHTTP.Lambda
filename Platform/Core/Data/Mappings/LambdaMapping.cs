using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="LambdaEntity"/> onto the table <c>lambdas</c>.
/// </summary>
internal sealed class LambdaMapping : IEntityTypeConfiguration<LambdaEntity>
{

    public void Configure(EntityTypeBuilder<LambdaEntity> lambdas)
    {
        lambdas.ToTable("lambdas");

        lambdas.HasKey(l => l.Id);

        lambdas.Property(l => l.Id).HasColumnName("id");
        lambdas.Property(l => l.PublicKey).HasColumnName("public_key");
        lambdas.Property(l => l.PrivateKey).HasColumnName("private_key");
        lambdas.Property(l => l.Tier).HasColumnName("tier").HasConversion(tier => (short)tier, number => StoredValues.Tier(number));
        lambdas.Property(l => l.TierChanged).HasColumnName("tier_changed");
        lambdas.Property(l => l.ActiveVersion).HasColumnName("active_version");
        lambdas.Property(l => l.Created).HasColumnName("created");
        lambdas.Property(l => l.Modified).HasColumnName("modified");
        lambdas.Property(l => l.Deployed).HasColumnName("deployed");
        lambdas.Property(l => l.LastSeen).HasColumnName("last_seen");
        lambdas.Property(l => l.AnalyticsSince).HasColumnName("analytics_since");
        lambdas.Property(l => l.Domain).HasColumnName("domain");
        lambdas.Property(l => l.View).HasColumnName("editor_view").HasConversion(view => (short)view, number => StoredValues.View(number));
        lambdas.Property(l => l.SecretSalt).HasColumnName("secret_salt");
        lambdas.Property(l => l.Blocked).HasColumnName("blocked");
        lambdas.Property(l => l.BlockReason).HasColumnName("block_reason");
        lambdas.Property(l => l.Connectivity).HasColumnName("connectivity").HasConversion<short>();
        lambdas.Property(l => l.ConnectivityChanged).HasColumnName("connectivity_changed");
        lambdas.Property(l => l.ConnectivityPurpose).HasColumnName("connectivity_purpose");
        lambdas.Property(l => l.ConnectivityNote).HasColumnName("connectivity_note");

        lambdas.HasIndex(l => l.PublicKey).IsUnique();
        lambdas.HasIndex(l => l.PrivateKey).IsUnique();
        lambdas.HasIndex(l => l.Domain).IsUnique().HasFilter("domain IS NOT NULL");
    }

}
