import { create } from 'zustand';
import axios from '../api/axios';

export const useInternStore = create((set) => ({
  interns: [],
  analytics: null,
  loading: false,

  fetchInterns: async (params = {}) => {
    set({ loading: true });
    try {
      const { data } = await axios.get('/interns', { params });
      set({ interns: data.data, loading: false });
    } catch (err) {
      set({ loading: false });
    }
  },

  fetchAnalytics: async () => {
    try {
      const { data } = await axios.get('/interns/analytics');
      set({ analytics: data.data });
    } catch (err) {}
  }
}));
