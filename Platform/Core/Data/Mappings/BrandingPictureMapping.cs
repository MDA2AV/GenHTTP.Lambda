using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="BrandingPictureEntity"/> onto the table <c>branding_pictures</c>.
/// </summary>
internal sealed class BrandingPictureMapping : IEntityTypeConfiguration<BrandingPictureEntity>
{

    public void Configure(EntityTypeBuilder<BrandingPictureEntity> pictures)
    {
        pictures.ToTable("branding_pictures");

        pictures.HasKey(p => p.Purpose);

        pictures.Property(p => p.Purpose).HasColumnName("purpose");
        pictures.Property(p => p.Type).HasColumnName("type");
        pictures.Property(p => p.Content).HasColumnName("content");
        pictures.Property(p => p.Updated).HasColumnName("updated");
    }

}
