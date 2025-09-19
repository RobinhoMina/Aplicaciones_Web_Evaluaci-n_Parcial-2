using Microsoft.EntityFrameworkCore;
using SportsEventManagementSystem.Server.Models;
using System.Collections.Generic;

namespace SportsEventManagementSystem.Server.Data
{
    public class ApplicationDbContext : DbContext
    {
        public ApplicationDbContext(DbContextOptions<ApplicationDbContext> options)
        : base(options) { }

        public DbSet<Event> Events => Set<Event>();
        public DbSet<Participant> Participants => Set<Participant>();
    }
}
