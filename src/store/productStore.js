import { create } from 'zustand';
import axios from 'axios';

export const useProductStore = create((set) => ({
  products: [],
  total: 0,
  limit: 10,
  skip: 0,
  categories: [],

  // Fetch products with pagination
  fetchProducts: async (limit = 10, skip = 0) => {
    const res = await axios.get(
      `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
    );

    set({
      products: res.data.products,
      total: res.data.total,
      limit,
      skip,
    });
  },

  // Fetch categories (NEW API returns objects now)
  fetchCategories: async () => {
    const res = await axios.get(
      'https://dummyjson.com/products/categories'
    );

    set({
      categories: res.data, // array of objects {slug, name, url}
    });
  },

  // Filter by category using slug
  filterByCategory: async (categorySlug) => {
    if (!categorySlug) {
      // If "All Categories" selected, reload paginated products
      const res = await axios.get(
        `https://dummyjson.com/products?limit=10&skip=0`
      );

      set({
        products: res.data.products,
        total: res.data.total,
        skip: 0,
      });

      return;
    }

    const res = await axios.get(
      `https://dummyjson.com/products/category/${categorySlug}`
    );

    set({
      products: res.data.products,
      total: res.data.total,
      skip: 0,
    });
  },

  // Search products
  searchProducts: async (query) => {
    const res = await axios.get(
      `https://dummyjson.com/products/search?q=${query}`
    );

    set({
      products: res.data.products,
      total: res.data.total,
      skip: 0,
    });
  },
}));
