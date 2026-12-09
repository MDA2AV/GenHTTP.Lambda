using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="EditorAddressEntity"/> onto the table <c>editor_addresses</c>.
/// </summary>
internal sealed class EditorAddressMapping : IEntityTypeConfiguration<EditorAddressEntity>
{

    public void Configure(EntityTypeBuilder<EditorAddressEntity> editors)
    {
        editors.ToTable("editor_addresses");

        editors.HasKey(e => new { e.LambdaId, e.Address });

        editors.Property(e => e.LambdaId).HasColumnName("lambda_id");
        editors.Property(e => e.Address).HasColumnName("address");
        editors.Property(e => e.FirstSeen).HasColumnName("first_seen");
        editors.Property(e => e.LastSeen).HasColumnName("last_seen");

        editors.HasOne<LambdaEntity>()
               .WithMany()
               .HasForeignKey(e => e.LambdaId)
               .OnDelete(DeleteBehavior.Cascade);
    }

}
