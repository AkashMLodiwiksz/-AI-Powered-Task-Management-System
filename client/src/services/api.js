import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export const taskService = {
  // Create task with natural language processing
  createTask: (naturalLanguageInput) =>
    api.post('/tasks', { naturalLanguageInput }),

  // Get all tasks with optional filters
  getTasks: (filters = {}) => {
    const params = new URLSearchParams();
    Object.entries(filters).forEach(([key, value]) => {
      if (value) params.append(key, value);
    });
    return api.get(`/tasks?${params.toString()}`);
  },

  // Get task by ID
  getTask: (id) => api.get(`/tasks/${id}`),

  // Update task
  updateTask: (id, updates) => api.put(`/tasks/${id}`, updates),

  // Delete task
  deleteTask: (id) => api.delete(`/tasks/${id}`),

  // Get AI scheduling suggestions
  getScheduleSuggestions: () => api.post('/tasks/ai/schedule'),

  // Get AI categorization suggestions
  getCategorizationSuggestions: () => api.post('/tasks/ai/categorize'),

  // Get task statistics
  getStatistics: () => api.get('/tasks/stats/overview'),
};

export default api;