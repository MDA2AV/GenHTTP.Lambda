using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="AgentRunEntity"/> onto the table <c>agent_runs</c>.
/// </summary>
internal sealed class AgentRunMapping : IEntityTypeConfiguration<AgentRunEntity>
{

    public void Configure(EntityTypeBuilder<AgentRunEntity> runs)
    {
        runs.ToTable("agent_runs");

        runs.HasKey(r => r.Id);

        runs.Property(r => r.Id).HasColumnName("id");
        runs.Property(r => r.Kind).HasColumnName("kind").HasConversion<short>();
        runs.Property(r => r.LambdaId).HasColumnName("lambda_id");
        runs.Property(r => r.State).HasColumnName("state").HasConversion<short>();
        runs.Property(r => r.Ending).HasColumnName("ending").HasConversion<short>();
        runs.Property(r => r.Prompt).HasColumnName("prompt");
        runs.Property(r => r.Options).HasColumnName("options");
        runs.Property(r => r.Guarded).HasColumnName("guarded");
        runs.Property(r => r.Language).HasColumnName("language");
        runs.Property(r => r.View).HasColumnName("view").HasConversion(view => (short)view, number => StoredValues.View(number));
        runs.Property(r => r.Deploy).HasColumnName("deploy");
        runs.Property(r => r.Feature).HasColumnName("feature");
        runs.Property(r => r.Before).HasColumnName("before_version");
        runs.Property(r => r.Continues).HasColumnName("continues");
        runs.Property(r => r.Continuation).HasColumnName("continuation").HasConversion<short>();
        runs.Property(r => r.Reference).HasColumnName("reference");
        runs.Property(r => r.Position).HasColumnName("position");
        runs.Property(r => r.WaitReason).HasColumnName("wait_reason").HasConversion<short>();
        runs.Property(r => r.WaitUntil).HasColumnName("wait_until");
        runs.Property(r => r.TimeLimit).HasColumnName("time_limit");
        runs.Property(r => r.StepLimit).HasColumnName("step_limit");
        runs.Property(r => r.Message).HasColumnName("message");
        runs.Property(r => r.Detail).HasColumnName("detail");
        runs.Property(r => r.InputTokens).HasColumnName("input_tokens");
        runs.Property(r => r.OutputTokens).HasColumnName("output_tokens");
        runs.Property(r => r.Cost).HasColumnName("cost");
        runs.Property(r => r.Currency).HasColumnName("currency");
        runs.Property(r => r.Followed).HasColumnName("followed");
        runs.Property(r => r.Follower).HasColumnName("follower");
        runs.Property(r => r.FollowerUntil).HasColumnName("follower_until");
        runs.Property(r => r.Ticket).HasColumnName("ticket");
        runs.Property(r => r.Created).HasColumnName("created");
        runs.Property(r => r.Started).HasColumnName("started");
        runs.Property(r => r.Ended).HasColumnName("ended");

        runs.HasIndex(r => r.Ticket).IsUnique();
        runs.HasIndex(r => new { r.LambdaId, r.Created });
        runs.HasIndex(r => r.State);
    }

}
