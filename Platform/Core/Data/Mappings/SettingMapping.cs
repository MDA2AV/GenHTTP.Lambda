using GenHTTP.Lambda.Data.Entities;

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Builders;

namespace GenHTTP.Lambda.Data;

/// <summary>
/// Maps <see cref="SettingEntity"/> onto the table <c>settings</c>.
/// </summary>
internal sealed class SettingMapping : IEntityTypeConfiguration<SettingEntity>
{

    public void Configure(EntityTypeBuilder<SettingEntity> settings)
    {
        settings.ToTable("settings");

        settings.HasKey(s => s.Key);

        settings.Property(s => s.Key).HasColumnName("key");
        settings.Property(s => s.Value).HasColumnName("value");
    }

}
