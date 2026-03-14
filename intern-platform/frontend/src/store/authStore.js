import { create } from 'zustand';
import axios from '../api/axios';

export const useAuthStore = create((set) => ({
  user: null,
  token: localStorage.getItem('intern_token'),
  loading: false,

  login: async (email, password) => {
    set({ loading: true });
    try {
      const { data } = await axios.post('/auth/login', { email, password });
      localStorage.setItem('intern_token', data.token);
      set({ user: data.admin, token: data.token, loading: false });
      return { success: true };
    } catch (err) {
      set({ loading: false });
      return { 
        success: false, 
        message: err.response?.data?.message || 'Login failed' 
      };
    }
  },

  logout: () => {
    localStorage.removeItem('intern_token');
    set({ user: null, token: null });
  },

  checkAuth: async () => {
    try {
      const { data } = await axios.get('/auth/me');
      set({ user: data.admin });
    } catch (err) {
      localStorage.removeItem('intern_token');
      set({ user: null, token: null });
    }
  }
}));
