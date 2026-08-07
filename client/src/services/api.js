import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Attach Authorization Token to requests
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth Routes
export const loginAdmin = (formData) => API.post('/auth/login', formData);
export const registerAdmin = (formData) => API.post('/auth/register', formData);
export const forgotPassword = (email) => API.post('/auth/forgot-password', { email }); // <-- Add this export
export const getMe = () => API.get('/auth/me');

// Lead Routes
export const getLeads = () => API.get('/leads');
export const createLead = (leadData) => API.post('/leads', leadData);
export const updateLeadStatus = (id, status) => API.patch(`/leads/${id}/status`, { status });
export const deleteLead = (id) => API.delete(`/leads/${id}`);
export const addLeadNote = (id, text) => API.post(`/leads/${id}/notes`, { text });

export default API;