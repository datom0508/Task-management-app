import React from 'react';

function TaskItem({ task, deleteTask, updateTask }) {
  if (!task) return null; // phòng thủ nếu truyền task undefined

  const handleDelete = () => {
    deleteTask && deleteTask(task.id);
  };

  const openEdit = () => {
    // gọi hàm updateTask từ parent để mở form edit (parent sẽ setEditingTask)
    updateTask && updateTask(task);
  };

  // an toàn: đảm bảo status là string trước khi gọi replace
  const statusText = (task.status ?? '').toString();
  const statusClass = statusText.replace(/\s/g, '-') || 'unknown';

  // Hiển thị dueDate dưới dạng ngày thân thiện, nếu có
  let dueDateText = '-';
  if (task.dueDate) {
    try {
      const d = new Date(task.dueDate);
      if (!isNaN(d)) dueDateText = d.toLocaleDateString();
    } catch {
      dueDateText = task.dueDate;
    }
  }

  return (
    <tr className={`task-item ${statusText === 'Done' ? 'completed' : ''}`}>
      <td>{task.title ?? '-'}</td>
      <td>{dueDateText}</td>
      <td>
        <span className={`status-badge ${statusClass}`}>
          {statusText || '-'}
        </span>
      </td>
      <td className="task-actions">
        {/* mở form edit */}
        <span onClick={openEdit} className="task-action-icon edit-icon" role="button" title="Edit">
          ✏️
        </span>

        {/* only show delete when Done */}
        {statusText === 'Done' && (
          <span onClick={handleDelete} className="task-action-icon delete-icon" role="button" title="Delete">
            🗑️
          </span>
        )}
      </td>
    </tr>
  );
}

export default TaskItem;
