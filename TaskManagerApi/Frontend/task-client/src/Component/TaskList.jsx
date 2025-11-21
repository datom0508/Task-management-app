// TaskList.js
import React from 'react';
import TaskItem from './TaskItem';

function TaskList({ tasks, deleteTask, updateTask }) {
  return (
    <div className="task-list-container">
      <table className="task-table">
        <thead>
          <tr>
            <th>Task</th>
            <th>Due-date</th>
            <th>Status</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {Array.isArray(tasks) && tasks.length > 0 ? (
            tasks.map((task, idx) => (
              // nếu task.id undefined thì dùng fallback `${idx}-${task?.title}`
              <TaskItem
                key={task?.id ?? `${idx}-${task?.title ?? 'task'}`}
                task={task}
                deleteTask={deleteTask}
                updateTask={updateTask}
              />
            ))
          ) : (
            <tr>
              <td colSpan="4" style={{ textAlign: 'center' }}>
                Không có task nào.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default TaskList;