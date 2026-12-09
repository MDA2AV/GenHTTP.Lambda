using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="QuietHoursEntity"/> onto the table <c>quiet_hours</c>.
/// </summary>
/// <remarks>
/// Keyed by the lambda, or 0 for the installation as a whole - a key that is
/// given rather than made, which EF would otherwise take 0 for.
/// </remarks>
internal sealed class QuietHoursMapping : IEntityTypeConfiguration<QuietHoursEntity>
{

    public void Configure(EntityTypeBuilder<QuietHoursEntity> quiet)
    {
        quiet.ToTable("quiet_hours");

        quiet.HasKey(q => q.LambdaId);

        quiet.Property(q => q.LambdaId).HasColumnName("lambda_id").ValueGeneratedNever();
        quiet.Property(q => q.Hours).HasColumnName("hours");
        quiet.Property(q => q.Covered).HasColumnName("covered");
        quiet.Property(q => q.Since).HasColumnName("since");
        quiet.Property(q => q.Updated).HasColumnName("updated");
    }

}
