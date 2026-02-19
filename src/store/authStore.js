import { create } from 'zustand';
import axios from 'axios';

export const useAuthStore = create((set) => ({
  user: null,
  token: typeof window !== 'undefined'
    ? localStorage.getItem('token')
    : null,

  login: async (username, password) => {
    const res = await axios.post(
      'https://dummyjson.com/auth/login',
      { username, password }
    );

    localStorage.setItem('token', res.data.token);

    set({
      user: res.data,
      token: res.data.token,
    });
  },

  logout: () => {
    localStorage.removeItem('token');
    set({ user: null, token: null });
  },
}));
