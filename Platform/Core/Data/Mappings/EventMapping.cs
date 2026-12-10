using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="EventEntity"/> onto the table <c>events</c>.
/// </summary>
internal sealed class EventMapping : IEntityTypeConfiguration<EventEntity>
{

    public void Configure(EntityTypeBuilder<EventEntity> events)
    {
        events.ToTable("events");

        events.HasKey(e => e.Id);

        events.Property(e => e.Id).HasColumnName("id");
        events.Property(e => e.Kind).HasColumnName("kind").HasConversion(kind => (short)kind, number => (LambdaEvent)number);
        events.Property(e => e.LambdaId).HasColumnName("lambda_id");
        events.Property(e => e.PublicKey).HasColumnName("public_key");
        events.Property(e => e.Occurred).HasColumnName("occurred");

        events.HasIndex(e => e.Occurred);
        events.HasIndex(e => new { e.Kind, e.Occurred });
    }

}
