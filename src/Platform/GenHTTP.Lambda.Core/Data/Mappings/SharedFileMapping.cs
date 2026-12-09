using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="SharedFileEntity"/> onto the table <c>shared_files</c>.
/// </summary>
internal sealed class SharedFileMapping : IEntityTypeConfiguration<SharedFileEntity>
{

    public void Configure(EntityTypeBuilder<SharedFileEntity> shared)
    {
        shared.ToTable("shared_files");

        shared.HasKey(f => f.Name);

        shared.Property(f => f.Name).HasColumnName("name");
        shared.Property(f => f.Bytes).HasColumnName("bytes");
        shared.Property(f => f.Hash).HasColumnName("hash");
        shared.Property(f => f.Updated).HasColumnName("updated");
        shared.Property(f => f.FontFamily).HasColumnName("font_family");
        shared.Property(f => f.FontFrom).HasColumnName("font_from");
        shared.Property(f => f.FontTo).HasColumnName("font_to");
        shared.Property(f => f.FontItalic).HasColumnName("font_italic");
        shared.Property(f => f.FontLetters).HasColumnName("font_letters");
    }

}
