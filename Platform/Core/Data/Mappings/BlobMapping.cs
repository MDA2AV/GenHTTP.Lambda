using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="BlobEntity"/> onto the table <c>blobs</c>.
/// </summary>
internal sealed class BlobMapping : IEntityTypeConfiguration<BlobEntity>
{

    public void Configure(EntityTypeBuilder<BlobEntity> blobs)
    {
        blobs.ToTable("blobs");

        blobs.HasKey(b => new { b.LambdaId, b.Hash });

        blobs.Property(b => b.LambdaId).HasColumnName("lambda_id").ValueGeneratedNever();
        blobs.Property(b => b.Hash).HasColumnName("hash");
        blobs.Property(b => b.Size).HasColumnName("size");
        blobs.Property(b => b.Chars).HasColumnName("chars");
        blobs.Property(b => b.GitSha1).HasColumnName("git_sha1");
        blobs.Property(b => b.GitSha256).HasColumnName("git_sha256");

        blobs.HasOne(b => b.Lambda)
             .WithMany()
             .HasForeignKey(b => b.LambdaId)
             .OnDelete(DeleteBehavior.Cascade);
    }

}
