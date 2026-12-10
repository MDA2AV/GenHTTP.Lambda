using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="AgentTicketEntity"/> onto the table <c>agent_tickets</c>.
/// </summary>
internal sealed class AgentTicketMapping : IEntityTypeConfiguration<AgentTicketEntity>
{

    public void Configure(EntityTypeBuilder<AgentTicketEntity> tickets)
    {
        tickets.ToTable("agent_tickets");

        tickets.HasKey(t => t.Hash);

        tickets.Property(t => t.Hash).HasColumnName("hash");
        tickets.Property(t => t.Model).HasColumnName("model").HasConversion<short>();
        tickets.Property(t => t.Effort).HasColumnName("effort").HasConversion<short>();
        tickets.Property(t => t.Expires).HasColumnName("expires");
    }

}
