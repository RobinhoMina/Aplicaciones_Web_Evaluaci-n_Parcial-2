var builder = DistributedApplication.CreateBuilder(args);

builder.AddProject<Projects.SportsEventManagementSystem_Server>("sportseventmanagementsystem-server");

builder.Build().Run();
