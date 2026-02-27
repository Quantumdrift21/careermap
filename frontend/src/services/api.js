import axios from 'axios';

const api = axios.create({ baseURL: '/api' });

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  updateProfile: (data) => api.patch('/auth/profile', data),
};

export const skillsAPI = {
  getAll: () => api.get('/skills'),
  add: (data) => api.post('/skills', data),
  remove: (skillId) => api.delete(`/skills/${skillId}`),
  analyzeGap: (targetRole) => api.post('/skills/analyze', { targetRole }),
  getHistory: () => api.get('/skills/history'),
};

export const jobMarketAPI = {
  getTrending: () => api.get('/job-market/trending'),
  getByRole: (role) => api.get(`/job-market/jobs?role=${role}`),
};

export const learningPathAPI = {
  generate: (data) => api.post('/learning-paths/generate', data),
  get: () => api.get('/learning-paths'),
  completeStep: (stepId) => api.patch(`/learning-paths/${stepId}/complete`),
};

export default api;
