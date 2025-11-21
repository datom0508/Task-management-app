import React, { useState, useEffect } from 'react';

function TaskInput({ onSave, onCancel, editingTask }) {

  const [title, setTitle] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [status, setStatus] = useState('Doing');

  // Khi editingTask thay đổi → load dữ liệu lên form
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDueDate(editingTask.dueDate?.split("T")[0]);
      setStatus(editingTask.status);
    }
  }, [editingTask]);

  const submitHandler = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    if (editingTask) {
      onSave({
        id: editingTask.id,
        title,
        dueDate,
        status
      });
    } else {
      onSave({ title, dueDate });
    }
  };

  return (
    <form className="task-input-form" onSubmit={submitHandler}>
      <input
        type="text"
        placeholder="Task title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="task-input"
      />

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
        className="task-input"
      />

      {editingTask && (
        <select className="task-input" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="Doing">Doing</option>
          <option value="Done">Done</option>
        </select>
      )}

      <div className="task-input-actions">
        <button type="submit" className="save-button">
          {editingTask ? "Update" : "Save"}
        </button>

        <button type="button" onClick={onCancel} className="cancel-button">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default TaskInput;
