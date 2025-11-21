import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5273/api/Task',
  headers: {
    'Content-Type': 'application/json',
  },
});

const TaskService = {
  getAllTasks: async () => {
    try {
      const response = await api.get('/');
      console.log(response.data)
      return response.data; 
    } catch (error) {
      console.error("Lỗi khi lấy tasks:", error);
      throw error; 
    }
  },

  addTask: async (taskData) => {
    try {
      const response = await api.post('/', taskData);
      return response.data;
    } catch (error) {
      console.error("Lỗi khi thêm task:", error);
      throw error;
    }
  },

  updateTask: async (taskId, updates) => {
    try {
      const response = await api.put(`/${taskId}`, updates);
      return response.data;
    } catch (error) {
      console.error(`Lỗi khi cập nhật task ID ${taskId}:`, error);
      throw error;
    }
  },

  deleteTask: async (taskId) => {
    try {
      await api.delete(`/${taskId}`);
      return { success: true };
    } catch (error) {
      console.error(`Lỗi khi xóa task ID ${taskId}:`, error);
      throw error;
    }
  },
};

export default TaskService;