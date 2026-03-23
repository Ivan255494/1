import { defineStore } from 'pinia';
import axios from 'axios';
import type { UserWithoutPassword, PaginatedResponse } from '@start33/shared-types';

interface UsersState {
  users: UserWithoutPassword[];
  total: number;
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

export const useUsersStore = defineStore('users', {
  state: (): UsersState => ({
    users: [],
    total: 0,
    page: 1,
    totalPages: 0,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchUsers(page = 1, limit = 10) {
      this.loading = true;
      this.error = null;
      try {
        const token = localStorage.getItem('token');
        console.log('[UsersStore] Fetching users...', { page, limit, hasToken: !!token });
        const { data } = await axios.get<PaginatedResponse<UserWithoutPassword>>('/api/users', {
          params: { page, limit },
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('[UsersStore] Users fetched successfully:', data);
        this.users = data.data;
        this.total = data.total;
        this.page = data.page;
        this.totalPages = data.totalPages;
      } catch (error) {
        console.error('[UsersStore] Error fetching users:', error);
        if (axios.isAxiosError(error)) {
          console.error('[UsersStore] Response:', error.response?.data);
          console.error('[UsersStore] Status:', error.response?.status);
        }
        this.error = error instanceof Error ? error.message : 'Ошибка загрузки пользователей';
      } finally {
        this.loading = false;
      }
    },

    async updateUserRole(id: string, role: 'admin' | 'customer') {
      const token = localStorage.getItem('token');
      const { data } = await axios.put(
        `/api/users/${id}/role`,
        { role },
        {
          headers: { Authorization: `Bearer ${token}` },
        },
      );
      const index = this.users.findIndex((u) => u._id === id);
      if (index !== -1) this.users[index] = data;
      return data;
    },
  },
});
