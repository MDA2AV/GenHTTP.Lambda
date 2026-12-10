using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="AgentRunEventEntity"/> onto the table <c>agent_run_events</c>.
/// </summary>
internal sealed class AgentRunEventMapping : IEntityTypeConfiguration<AgentRunEventEntity>
{

    public void Configure(EntityTypeBuilder<AgentRunEventEntity> happened)
    {
        happened.ToTable("agent_run_events");

        happened.HasKey(e => new { e.RunId, e.Number });

        happened.Property(e => e.RunId).HasColumnName("run_id");
        happened.Property(e => e.Number).HasColumnName("number");
        happened.Property(e => e.At).HasColumnName("at");
        happened.Property(e => e.Kind).HasColumnName("kind").HasConversion<short>();
        happened.Property(e => e.Key).HasColumnName("key");
        happened.Property(e => e.Data).HasColumnName("data");
    }

}
