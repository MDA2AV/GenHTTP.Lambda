using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="AddressBlockEntity"/> onto the table <c>address_blocks</c>.
/// </summary>
internal sealed class AddressBlockMapping : IEntityTypeConfiguration<AddressBlockEntity>
{

    public void Configure(EntityTypeBuilder<AddressBlockEntity> blocks)
    {
        blocks.ToTable("address_blocks");

        blocks.HasKey(b => b.Id);

        blocks.Property(b => b.Id).HasColumnName("id");
        blocks.Property(b => b.Address).HasColumnName("address");
        blocks.Property(b => b.Reason).HasColumnName("reason");
        blocks.Property(b => b.PublicKey).HasColumnName("public_key");
        blocks.Property(b => b.Created).HasColumnName("created");

        blocks.HasIndex(b => b.Address).IsUnique();
    }

}
