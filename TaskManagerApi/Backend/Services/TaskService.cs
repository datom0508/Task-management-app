
// TaskService.cs
using TaskManagerApi.Dtos;
using TaskManagerApi.Models;
using TaskManagerApi.Repositories;

namespace TaskManagerApi.Services
{
    public class TaskService : ITaskService
    {
        private readonly IRepository<TaskItem> _repo;
        public TaskService(IRepository<TaskItem> repo)
        {
            _repo = repo;
        }

        public async Task<IEnumerable<TaskDto>> GetAllAsync(string? search = null)
        {
            var list = string.IsNullOrWhiteSpace(search)
                ? await _repo.GetAllAsync()
                : await _repo.GetByConditionAsync(t => t.Title.Contains(search!)
            );

            return list.Select(ToDto);
        }

        public async Task<TaskDto?> GetByIdAsync(int id)
        {
            var entity = await _repo.GetByIdAsync(id);
            return entity == null ? null : ToDto(entity);
        }

        public async Task<TaskDto> CreateAsync(CreateTaskDto input)
        {
            if (string.IsNullOrWhiteSpace(input.Title))
                throw new ArgumentException("Title is required");

            if (await _repo.GetByConditionAsync(t => t.Title == input.Title)
                .ContinueWith(t => t.Result.Any()))
                throw new InvalidOperationException("Task already exists");

            var entity = new TaskItem
            {
                Title = input.Title.Trim(),
                // Status = input.Status ?? "Pending",
                DueDate = input.DueDate
            };

            await _repo.AddAsync(entity);
            await _repo.SaveChangesAsync();

            return ToDto(entity);
        }

        public async Task<bool> UpdateAsync(int id, UpdateTaskDto input)
        {
            var exists = await _repo.GetByIdAsync(id);
            if (exists is null) return false;

            exists.Title = input.Title;
            exists.Status = input.Status;
            exists.DueDate = input.DueDate;

            _repo.Update(exists);
            await _repo.SaveChangesAsync();

            return true;
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var exists = await _repo.GetByIdAsync(id);
            if (exists is null) return false;

            _repo.Remove(exists);
            await _repo.SaveChangesAsync();

            return true;
        }

        private static TaskDto ToDto(TaskItem t) => new TaskDto(t.Id, t.Title, t.DueDate, t.Status);
    }
}