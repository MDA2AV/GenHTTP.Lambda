using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="ActivationEntity"/> onto the table <c>activations</c>.
/// </summary>
internal sealed class ActivationMapping : IEntityTypeConfiguration<ActivationEntity>
{

    public void Configure(EntityTypeBuilder<ActivationEntity> activations)
    {
        activations.ToTable("activations");

        activations.HasKey(a => a.Id);

        activations.Property(a => a.Id).HasColumnName("id");
        activations.Property(a => a.LambdaId).HasColumnName("lambda_id");
        activations.Property(a => a.Version).HasColumnName("version");
        activations.Property(a => a.Started).HasColumnName("started");
        activations.Property(a => a.Origin).HasColumnName("origin").HasConversion<short>();
        activations.Property(a => a.Ended).HasColumnName("ended");
        activations.Property(a => a.EndedBy).HasColumnName("ended_by").HasConversion<short>();

        activations.HasIndex(a => new { a.LambdaId, a.Started });

        activations.HasOne(a => a.Lambda)
                   .WithMany()
                   .HasForeignKey(a => a.LambdaId)
                   .OnDelete(DeleteBehavior.Cascade);
    }

}
