using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="AgentFileEntity"/> onto the table <c>agent_files</c>.
/// </summary>
internal sealed class AgentFileMapping : IEntityTypeConfiguration<AgentFileEntity>
{

    public void Configure(EntityTypeBuilder<AgentFileEntity> travelled)
    {
        travelled.ToTable("agent_files");

        travelled.HasKey(f => f.Id);

        travelled.Property(f => f.Id).HasColumnName("id");
        travelled.Property(f => f.Direction).HasColumnName("direction").HasConversion<short>();
        travelled.Property(f => f.RunId).HasColumnName("run_id");
        travelled.Property(f => f.LambdaId).HasColumnName("lambda_id");
        travelled.Property(f => f.Name).HasColumnName("name");
        travelled.Property(f => f.MediaType).HasColumnName("media_type");
        travelled.Property(f => f.Size).HasColumnName("size");
        travelled.Property(f => f.Sha256).HasColumnName("sha256");
        travelled.Property(f => f.Description).HasColumnName("description");
        travelled.Property(f => f.Created).HasColumnName("created");

        travelled.HasIndex(f => f.RunId);
        travelled.HasIndex(f => f.LambdaId);
    }

}
