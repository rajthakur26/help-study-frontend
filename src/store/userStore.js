import { create } from 'zustand';
import axios from 'axios';

export const useUserStore = create((set) => ({
  users: [],
  total: 0,
  limit: 10,
  skip: 0,

  fetchUsers: async (limit = 10, skip = 0) => {
    const res = await axios.get(
      `https://dummyjson.com/users?limit=${limit}&skip=${skip}`
    );

    set({
      users: res.data.users,
      total: res.data.total,
      limit,
      skip,
    });
  },

  searchUsers: async (query) => {
    const res = await axios.get(
      `https://dummyjson.com/users/search?q=${query}`
    );

    set({
      users: res.data.users,
      total: res.data.total,
    });
  },
}));
