import React from 'react';

function TaskItem({ task, deleteTask, updateTask }) {
  if (!task) return null;

  const handleDelete = () => {
    deleteTask && deleteTask(task.id);
  };

  const openEdit = () => {
    updateTask && updateTask(task);
  };

  const statusText = (task.status ?? '').toString();
  const statusClass = statusText.replace(/\s/g, '-') || 'unknown';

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
        <span onClick={openEdit} className="task-action-icon edit-icon" role="button" title="Edit">
          ✏️
        </span>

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
