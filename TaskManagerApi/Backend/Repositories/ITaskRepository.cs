
// ITaskRepository.cs
using TaskManagerApi.Models;
namespace TaskManagerApi.Repositories;
public interface ITaskRepository : IRepository<TaskItem>
{
 Task<bool> ExistsByNameAsync(string Title);
}