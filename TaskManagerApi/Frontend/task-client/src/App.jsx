import React, { useState, useEffect } from 'react';
import TaskService from './Service/TaskService';
import TaskInput from './Component/TaskInput';
import TaskList from './Component/TaskList';
import TaskFilter from './Component/TaskFilter';
import './App.css'; 

function App() {
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState('All');
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);

  const [editingTask, setEditingTask] = useState(null); // ⭐ NEW

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const data = await TaskService.getAllTasks();
        setTasks(data);
      } catch (error) {
        console.error("Lỗi khi lấy tasks:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchTasks();
  }, []);

  // ADD
  const addTaskHandler = async ({ title, dueDate }) => {
    try {
      const newTask = await TaskService.addTask({ title, dueDate });
      setTasks(prev => [...prev, newTask]);
      setShowForm(false);
    } catch (error) {
      console.error("Lỗi khi thêm task:", error);
    }
  };

  // UPDATE
  const updateTaskHandler = async ({ id, title, status, dueDate }) => {
    try {
      const updated = await TaskService.updateTask(id, { title: title, status: status, dueDate: dueDate });
      setTasks(prev => prev.map(t => (t.id === id ? updated : t)));
      setShowForm(false);
      setEditingTask(null);
    } catch (error) {
      console.error("Lỗi khi cập nhật task:", error);
    }
  };

  // DELETE
  const deleteTaskHandler = async (taskId) => {
    try {
      await TaskService.deleteTask(taskId);
      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (error) {
      console.error("Lỗi khi xóa task:", error);
    }
  };

  const filteredTasks = tasks.filter(task => {
    if (filter === 'All') return true;
    return task.status === filter;
  });

  return (
    <div className="app-container">
      <h1 className="app-title">Task management app</h1>

      {!showForm && (
        <button className="add-button main-add" onClick={() => { setEditingTask(null); setShowForm(true); }}>
          Add Task
        </button>
      )}
      

      {showForm && (
        <TaskInput
        onSave={editingTask ? updateTaskHandler : addTaskHandler}
        onCancel={() => { setShowForm(false); setEditingTask(null); }}
        editingTask={editingTask}   // ⭐ NEW
        />
      )}

      <TaskFilter filter={filter} setFilter={setFilter} />

      <TaskList
        tasks={filteredTasks}
        deleteTask={deleteTaskHandler}
        updateTask={task => { setEditingTask(task); setShowForm(true); }} // ⭐ NEW open edit form
      />
    </div>
  );
}

export default App;
