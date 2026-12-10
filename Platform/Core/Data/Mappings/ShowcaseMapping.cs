using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="ShowcaseEntity"/> onto the table <c>showcases</c>.
/// </summary>
internal sealed class ShowcaseMapping : IEntityTypeConfiguration<ShowcaseEntity>
{

    public void Configure(EntityTypeBuilder<ShowcaseEntity> showcases)
    {
        showcases.ToTable("showcases");

        showcases.HasKey(s => s.LambdaId);

        showcases.Property(s => s.LambdaId).HasColumnName("lambda_id").ValueGeneratedNever();
        showcases.Property(s => s.Title).HasColumnName("title");
        showcases.Property(s => s.Description).HasColumnName("description");
        showcases.Property(s => s.Image).HasColumnName("image");
        showcases.Property(s => s.ImageBytes).HasColumnName("image_bytes");
        showcases.Property(s => s.ImageType).HasColumnName("image_type");
        showcases.Property(s => s.Created).HasColumnName("created");
        showcases.Property(s => s.Updated).HasColumnName("updated");

        showcases.HasOne(s => s.Lambda)
                 .WithOne()
                 .HasForeignKey<ShowcaseEntity>(s => s.LambdaId)
                 .OnDelete(DeleteBehavior.Cascade);
    }

}
