using Microsoft.EntityFrameworkCore;

namespace BasicApplication.Model
{
    public class EmployeeDbContext : DbContext
    {
        public EmployeeDbContext(DbContextOptions<EmployeeDbContext> options) : base(options)
        {
        }

        public DbSet<EmployeeData> EmployeeDetails { get; set; }

       
    }
}
