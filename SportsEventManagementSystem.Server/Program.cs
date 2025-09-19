using Microsoft.EntityFrameworkCore;
using SportsEventManagementSystem.Server.Data;

var builder = WebApplication.CreateBuilder(args);

// Register EF Core DbContext
builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

// Define CORS policy
var MyAllowSpecificOrigins = "_myAllowSpecificOrigins";
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy =>
        {
            policy.WithOrigins("http://localhost:4200", "http://[::1]:4200")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

// Add controller support
builder.Services.AddControllers();

var app = builder.Build();

// Middleware pipeline
app.UseHttpsRedirection();
app.UseCors(MyAllowSpecificOrigins); // 👈 Must be before UseAuthorization
app.UseAuthorization();
app.MapControllers();

app.Run();
