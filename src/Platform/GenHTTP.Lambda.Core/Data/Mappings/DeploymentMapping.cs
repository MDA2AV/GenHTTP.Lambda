using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="DeploymentEntity"/> onto the table <c>deployments</c>.
/// </summary>
internal sealed class DeploymentMapping : IEntityTypeConfiguration<DeploymentEntity>
{

    public void Configure(EntityTypeBuilder<DeploymentEntity> deployments)
    {
        deployments.ToTable("deployments");

        deployments.HasKey(d => d.Id);

        deployments.Property(d => d.Id).HasColumnName("id");
        deployments.Property(d => d.LambdaId).HasColumnName("lambda_id");
        deployments.Property(d => d.Version).HasColumnName("version");
        deployments.Property(d => d.Created).HasColumnName("created");
        deployments.Property(d => d.Specification).HasColumnName("specification");
        deployments.Property(d => d.Change).HasColumnName("change");
        deployments.Property(d => d.Origin).HasColumnName("origin").HasConversion<short>();
        deployments.Property(d => d.Writer).HasColumnName("writer").HasConversion<short>();
        deployments.Property(d => d.AgentModel).HasColumnName("agent_model").HasConversion<short>();
        deployments.Property(d => d.AgentEffort).HasColumnName("agent_effort").HasConversion<short>();
        deployments.Property(d => d.AgentRun).HasColumnName("agent_run");
        deployments.Property(d => d.AgentOptions).HasColumnName("agent_options");

        deployments.HasIndex(d => new { d.LambdaId, d.Version }).IsUnique();

        deployments.HasOne(d => d.Lambda)
                   .WithMany(l => l.Deployments)
                   .HasForeignKey(d => d.LambdaId)
                   .OnDelete(DeleteBehavior.Cascade);
    }

}
