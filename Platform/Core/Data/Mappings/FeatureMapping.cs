using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="FeatureEntity"/> onto the table <c>features</c>.
/// </summary>
internal sealed class FeatureMapping : IEntityTypeConfiguration<FeatureEntity>
{

    public void Configure(EntityTypeBuilder<FeatureEntity> features)
    {
        features.ToTable("features");

        features.HasKey(f => f.Id);

        features.Property(f => f.Id).HasColumnName("id");
        features.Property(f => f.LambdaId).HasColumnName("lambda_id");
        features.Property(f => f.Key).HasColumnName("key");
        features.Property(f => f.Name).HasColumnName("name");
        features.Property(f => f.Branch).HasColumnName("branch");
        features.Property(f => f.Specification).HasColumnName("specification");
        features.Property(f => f.Change).HasColumnName("change");
        features.Property(f => f.BaseVersion).HasColumnName("base_version");
        features.Property(f => f.Origin).HasColumnName("origin").HasConversion<short>();
        features.Property(f => f.Writer).HasColumnName("writer").HasConversion<short>();
        features.Property(f => f.AgentModel).HasColumnName("agent_model").HasConversion<short>();
        features.Property(f => f.AgentEffort).HasColumnName("agent_effort").HasConversion<short>();
        features.Property(f => f.AgentRun).HasColumnName("agent_run");
        features.Property(f => f.AgentOptions).HasColumnName("agent_options");
        features.Property(f => f.Created).HasColumnName("created");
        features.Property(f => f.Modified).HasColumnName("modified");
        features.Property(f => f.Preview).HasColumnName("preview");
        features.Property(f => f.Previewed).HasColumnName("previewed");
        features.Property(f => f.Revision).HasColumnName("revision");
        features.Property(f => f.PreviewOf).HasColumnName("preview_of");

        features.HasIndex(f => f.Key).IsUnique();
        features.HasIndex(f => f.LambdaId);
        features.HasIndex(f => new { f.LambdaId, f.Branch }).IsUnique();

        features.HasOne(f => f.Lambda)
                .WithMany()
                .HasForeignKey(f => f.LambdaId)
                .OnDelete(DeleteBehavior.Cascade);
    }

}
