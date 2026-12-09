using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="DatabaseOptimizationEntity"/> onto the table <c>database_optimizations</c>.
/// </summary>
internal sealed class DatabaseOptimizationMapping : IEntityTypeConfiguration<DatabaseOptimizationEntity>
{

    public void Configure(EntityTypeBuilder<DatabaseOptimizationEntity> optimizations)
    {
        optimizations.ToTable("database_optimizations");

        optimizations.HasKey(o => o.LambdaId);

        optimizations.Property(o => o.LambdaId).HasColumnName("lambda_id").ValueGeneratedNever();
        optimizations.Property(o => o.Optimized).HasColumnName("optimized");
        optimizations.Property(o => o.Millis).HasColumnName("millis");
        optimizations.Property(o => o.SizeBefore).HasColumnName("size_before");
        optimizations.Property(o => o.SizeAfter).HasColumnName("size_after");
        optimizations.Property(o => o.Steps).HasColumnName("steps");
        optimizations.Property(o => o.Skipped).HasColumnName("skipped");
        optimizations.Property(o => o.Failure).HasColumnName("failure");
    }

}
