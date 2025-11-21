using Microsoft.EntityFrameworkCore;
using Microsoft.OpenApi.Models;
using TaskManagerApi.Data;
using TaskManagerApi.Repositories;
using TaskManagerApi.Services;

var builder = WebApplication.CreateBuilder(args);

// 1. Định nghĩa tên Policy CORS
const string MyAllowSpecificOrigins = "_myAllowSpecificOrigins"; 

// Connection string
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

// EF Core
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseMySql(connectionString, ServerVersion.AutoDetect(connectionString))
);

// ==========================================================
// THÊM CẤU HÌNH CORS VÀO ĐÂY
// ==========================================================
builder.Services.AddCors(options =>
{
    options.AddPolicy(name: MyAllowSpecificOrigins,
        policy  =>
        {
            // Chỉ định rõ Nguồn gốc (Origin) của Frontend React đang chạy (thường là 5173 hoặc 3000)
            policy.WithOrigins("http://localhost:5173") 
                  .AllowAnyHeader() // Cho phép tất cả các header (ví dụ: Content-Type, Authorization)
                  .AllowAnyMethod(); // Cho phép các phương thức GET, POST, PUT, DELETE, v.v.
        });
});
// ==========================================================

// Controller + Swagger
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new OpenApiInfo { Title = "TaskManagerApi", Version = "v1" });
});

// DI Repository & Service
builder.Services.AddScoped<IRepository<TaskManagerApi.Models.TaskItem>, TaskRepository>();
builder.Services.AddScoped<ITaskService, TaskService>();

var app = builder.Build();

// Tạo DB nếu chưa có
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
    db.Database.EnsureCreated();
}

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(c =>
    {
        c.SwaggerEndpoint("/swagger/v1/swagger.json", "TaskManagerApi v1");
    });
}

app.UseHttpsRedirection();

// ==========================================================
// SỬ DỤNG CORS POLICY VÀO ĐÂY (PHẢI TRƯỚC MapControllers)
// ==========================================================
app.UseCors(MyAllowSpecificOrigins); 
// ==========================================================

app.MapControllers();
app.Run();