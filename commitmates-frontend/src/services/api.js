import axios from 'axios';

const API_URL = 'http://localhost:8081/api';

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

export const userAPI = {
  getProfile: () => api.get('/users/profile'),
  updateProfile: (data) => api.put('/users/profile', data),
  getMatches: () => api.get('/users/matches'),
};

export const projectAPI = {
  getAll: () => api.get('/projects'),
  create: (projectData) => api.post('/projects', projectData),
  getTeamMembers: (projectId) => api.get(`/projects/${projectId}/team`)
};

export const requestAPI = {
  sendRequest: (projectId, message) => api.post(`/requests/project/${projectId}`, { message }),
  getIncoming: () => api.get('/requests/incoming'),
  getOutgoing: () => api.get('/requests/outgoing'),
  updateStatus: (requestId, status) => api.put(`/requests/${requestId}/status`, { status })
};

export default api;
