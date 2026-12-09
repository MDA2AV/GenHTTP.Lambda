using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="SecretEntity"/> onto the table <c>secrets</c>.
/// </summary>
internal sealed class SecretMapping : IEntityTypeConfiguration<SecretEntity>
{

    public void Configure(EntityTypeBuilder<SecretEntity> secrets)
    {
        secrets.ToTable("secrets");

        secrets.HasKey(s => s.Id);

        secrets.Property(s => s.Id).HasColumnName("id");
        secrets.Property(s => s.LambdaId).HasColumnName("lambda_id");
        secrets.Property(s => s.FeatureId).HasColumnName("feature_id");
        secrets.Property(s => s.Name).HasColumnName("name");
        secrets.Property(s => s.Value).HasColumnName("value");
        secrets.Property(s => s.Created).HasColumnName("created");
        secrets.Property(s => s.Changed).HasColumnName("changed");

        secrets.HasIndex(s => new { s.LambdaId, s.FeatureId, s.Name });

        secrets.HasOne<LambdaEntity>()
               .WithMany()
               .HasForeignKey(s => s.LambdaId)
               .OnDelete(DeleteBehavior.Cascade);

        secrets.HasOne<FeatureEntity>()
               .WithMany()
               .HasForeignKey(s => s.FeatureId)
               .OnDelete(DeleteBehavior.Cascade);
    }

}
