import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000';

const api = axios.create({
  baseURL: `${API_URL}/api/v1`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Patient APIs
export const patientAPI = {
  getAll: () => api.get('/patients'),
  getById: (id) => api.get(`/patients/${id}`),
  create: (data) => api.post('/patients', data),
  update: (id, data) => api.put(`/patients/${id}`, data),
  delete: (id) => api.delete(`/patients/${id}`),
  search: (query) => api.get(`/patients/search?q=${query}`),
};

// Appointment APIs
export const appointmentAPI = {
  getAll: () => api.get('/appointments'),
  getById: (id) => api.get(`/appointments/${id}`),
  create: (data) => api.post('/appointments', data),
  update: (id, data) => api.put(`/appointments/${id}`, data),
  delete: (id) => api.delete(`/appointments/${id}`),
  getAvailableSlots: (doctorId, date) => 
    api.get(`/appointments/slots?doctorId=${doctorId}&date=${date}`),
  confirm: (id) => api.post(`/appointments/${id}/confirm`),
  cancel: (id) => api.post(`/appointments/${id}/cancel`),
};

// Queue APIs
export const queueAPI = {
  getStatus: () => api.get('/queue/status'),
  getPatients: () => api.get('/queue'),
  addPatient: (data) => api.post('/queue', data),
  removePatient: (id) => api.delete(`/queue/${id}`),
  promote: (id, priority) => api.put(`/queue/${id}/promote`, { priority }),
  getPosition: (id) => api.get(`/queue/position/${id}`),
  callNext: () => api.post('/queue/next'),
};

// Doctor APIs
export const doctorAPI = {
  getAll: () => api.get('/doctors'),
  getById: (id) => api.get(`/doctors/${id}`),
  create: (data) => api.post('/doctors', data),
  update: (id, data) => api.put(`/doctors/${id}`, data),
  delete: (id) => api.delete(`/doctors/${id}`),
  getAvailability: (id) => api.get(`/doctors/${id}/availability`),
  updateAvailability: (id, data) => api.put(`/doctors/${id}/availability`, data),
};

// AI APIs
export const aiAPI = {
  recommendDoctors: (patientId) => api.post('/ai/recommend-doctors', { patientId }),
  predictPriority: (data) => api.post('/ai/predict-priority', data),
  predictWaitTime: (data) => api.post('/ai/predict-wait-time', data),
  predictNoShow: (data) => api.post('/ai/predict-no-show', data),
};

// Analytics APIs
export const analyticsAPI = {
  getDashboard: () => api.get('/analytics/dashboard'),
  getDepartmentStats: () => api.get('/analytics/departments'),
  getDoctorPerformance: () => api.get('/analytics/doctors-performance'),
  getWaitTimeTrends: (days) => api.get(`/analytics/wait-time-trends?days=${days}`),
  getReports: () => api.get('/analytics/reports'),
};

export default api;