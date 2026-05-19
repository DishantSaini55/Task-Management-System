import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth service
export const authService = {
  register: (username, email, password) =>
    api.post('/auth/register', { username, email, password }),
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
  getProfile: () =>
    api.get('/auth/profile'),
  getAllUsers: () =>
    api.get('/auth/users'),
};

// Task service
export const taskService = {
  getTasks: (page = 1, limit = 10) =>
    api.get('/tasks', { params: { page, limit } }),
  getTaskById: (taskId) =>
    api.get(`/tasks/${taskId}`),
  createTask: (taskData) =>
    api.post('/tasks', taskData),
  updateTask: (taskId, taskData) =>
    api.put(`/tasks/${taskId}`, taskData),
  deleteTask: (taskId) =>
    api.delete(`/tasks/${taskId}`),
};

export default api;
