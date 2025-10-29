import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const AuthAPI = {
  async login(email, password) {
    const { data } = await api.post('/auth/login', { email, password });
    return data;
  },
  async register(name, email, password) {
    const { data } = await api.post('/auth/register', { name, email, password });
    return data;
  },
};

export const ExpenseAPI = {
  async list(params = {}) {
    const { data } = await api.get('/expenses', { params });
    return data;
  },
  async create(payload) {
    const { data } = await api.post('/expenses', payload);
    return data;
  },
  async update(id, payload) {
    const { data } = await api.put(`/expenses/${id}`, payload);
    return data;
  },
  async remove(id) {
    const { data } = await api.delete(`/expenses/${id}`);
    return data;
  },
};

export default api;
