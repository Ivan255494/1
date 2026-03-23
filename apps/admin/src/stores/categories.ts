import { defineStore } from 'pinia';
import axios from 'axios';
import type { Category, CreateCategoryDto, UpdateCategoryDto } from '@start33/shared-types';

interface CategoriesState {
  categories: Category[];
  loading: boolean;
  error: string | null;
}

export const useCategoriesStore = defineStore('categories', {
  state: (): CategoriesState => ({
    categories: [],
    loading: false,
    error: null,
  }),

  actions: {
    async fetchCategories() {
      this.loading = true;
      this.error = null;
      try {
        const { data } = await axios.get('/api/categories');
        this.categories = data;
      } catch (error) {
        this.error = error instanceof Error ? error.message : 'Ошибка загрузки категорий';
      } finally {
        this.loading = false;
      }
    },

    async createCategory(dto: CreateCategoryDto) {
      const token = localStorage.getItem('token');
      const { data } = await axios.post('/api/categories', dto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.categories.push(data);
      return data;
    },

    async updateCategory(id: string, dto: UpdateCategoryDto) {
      const token = localStorage.getItem('token');
      const { data } = await axios.put(`/api/categories/${id}`, dto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const index = this.categories.findIndex((c) => c._id === id);
      if (index !== -1) this.categories[index] = data;
      return data;
    },

    async deleteCategory(id: string) {
      const token = localStorage.getItem('token');
      await axios.delete(`/api/categories/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      this.categories = this.categories.filter((c) => c._id !== id);
    },
  },
});
