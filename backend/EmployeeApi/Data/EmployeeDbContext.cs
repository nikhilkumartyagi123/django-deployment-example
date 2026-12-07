using EmployeeApi.Models;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace EmployeeApi.Data;

public class EmployeeDbContext(DbContextOptions<EmployeeDbContext> options) : IdentityDbContext<IdentityUser>(options)
{
    public DbSet<Employee> Employees => Set<Employee>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.Entity<Employee>(entity =>
        {
            entity.Property(e => e.Email).UseCollation("NOCASE");
            entity.HasIndex(e => e.Email).IsUnique();
            entity.Property(e => e.Salary).HasConversion<double>();
        });
    }
}
