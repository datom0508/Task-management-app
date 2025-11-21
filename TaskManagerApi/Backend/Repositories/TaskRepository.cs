
// TaskRepository.cs
using Microsoft.EntityFrameworkCore;
using TaskManagerApi.Data;
using TaskManagerApi.Models;
using System.Linq.Expressions;
namespace TaskManagerApi.Repositories;
public class TaskRepository : ITaskRepository
{
    private readonly AppDbContext _db;
    public TaskRepository(AppDbContext db) => _db = db;

    // Get all tasks
    public async Task<IEnumerable<TaskItem>> GetAllAsync()
    {
        return await _db.Tasks.AsNoTracking().ToListAsync();
    }

    // Get tasks theo điều kiện
    public async Task<IEnumerable<TaskItem>> GetByConditionAsync(Expression<Func<TaskItem, bool>> predicate)
    {
        return await _db.Tasks.AsNoTracking().Where(predicate).ToListAsync();
    }

    // Get by Id
    public async Task<TaskItem?> GetByIdAsync(int id)
    {
        return await _db.Tasks.AsNoTracking().FirstOrDefaultAsync(s => s.Id == id);
    }

    // Add task
    public async Task<TaskItem> AddAsync(TaskItem entity)
    {
        var entry = await _db.Tasks.AddAsync(entity);
        return entry.Entity;
    }

    public void Update(TaskItem entity) => _db.Tasks.Update(entity);

    public void Remove(TaskItem entity) => _db.Tasks.Remove(entity);

    public Task<int> SaveChangesAsync() => _db.SaveChangesAsync();

    public Task<bool> ExistsByNameAsync(string Title) => _db.Tasks.AnyAsync(s => s.Title == Title);
}
