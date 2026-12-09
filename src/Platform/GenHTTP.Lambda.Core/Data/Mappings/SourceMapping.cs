using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="SourceEntity"/> onto the table <c>sources</c>.
/// </summary>
internal sealed class SourceMapping : IEntityTypeConfiguration<SourceEntity>
{

    public void Configure(EntityTypeBuilder<SourceEntity> sources)
    {
        sources.ToTable("sources");

        sources.HasKey(s => s.LambdaId);

        sources.Property(s => s.LambdaId).HasColumnName("lambda_id").ValueGeneratedNever();
        sources.Property(s => s.Published).HasColumnName("published");
        sources.Property(s => s.License).HasColumnName("license");
        sources.Property(s => s.Author).HasColumnName("author");
        sources.Property(s => s.Stars).HasColumnName("stars");
        sources.Property(s => s.About).HasColumnName("about");
        sources.Property(s => s.AboutVersion).HasColumnName("about_version");
        sources.Property(s => s.PublishedAt).HasColumnName("published_at");
        sources.Property(s => s.Updated).HasColumnName("updated");

        sources.HasOne(s => s.Lambda)
               .WithOne()
               .HasForeignKey<SourceEntity>(s => s.LambdaId)
               .OnDelete(DeleteBehavior.Cascade);
    }

}
