import axios from 'axios';

const API_URL = 'https://api.aireplybot.com/v1'; // Mock API URL

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptors for Auth Token
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const emailService = {
  getEmails: () => api.get('/emails'),
  sendReply: (id, data) => api.post(`/emails/${id}/reply`, data),
  generateAI: (prompt) => api.post('/ai/generate', { prompt }),
  getAnalytics: () => api.get('/analytics'),
};

export default api;