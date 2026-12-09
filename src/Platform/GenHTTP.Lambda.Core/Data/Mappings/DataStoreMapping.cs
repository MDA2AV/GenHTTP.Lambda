using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="DataStoreEntity"/> onto the table <c>data_stores</c>.
/// </summary>
internal sealed class DataStoreMapping : IEntityTypeConfiguration<DataStoreEntity>
{

    public void Configure(EntityTypeBuilder<DataStoreEntity> stores)
    {
        stores.ToTable("data_stores");

        stores.HasKey(s => new { s.LambdaId, s.Kind });

        stores.Property(s => s.LambdaId).HasColumnName("lambda_id");
        stores.Property(s => s.Kind).HasColumnName("kind");
        stores.Property(s => s.Enabled).HasColumnName("enabled");
        stores.Property(s => s.Changed).HasColumnName("changed");

        stores.HasOne(s => s.Lambda)
              .WithMany()
              .HasForeignKey(s => s.LambdaId)
              .OnDelete(DeleteBehavior.Cascade);
    }

}
