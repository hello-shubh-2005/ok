import api from './api';

export const interviewService = {
  create: (data) => api.post('/interviews', data),
  getAll: (page, limit) => 
    api.get('/interviews', { params: { page, limit } }),
  getById: (id) => api.get(`/interviews/${id}`),
  updateStatus: (id, status) => 
    api.patch(`/interviews/${id}/status`, { status }),
  submitFeedback: (id, data) => 
    api.post(`/interviews/${id}/feedback`, data),
};

export default interviewService;