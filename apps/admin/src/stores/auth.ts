import { defineStore } from 'pinia';
import axios from 'axios';
import type { UserWithoutPassword } from '@start33/shared-types';

interface AuthState {
  user: UserWithoutPassword | null;
  token: string | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export const useAuthStore = defineStore('auth', {
  state: (): AuthState => ({
    user: null,
    token: localStorage.getItem('token'),
    isAuthenticated: !!localStorage.getItem('token'),
    loading: false,
    error: null,
  }),

  actions: {
    async login(email: string, password: string) {
      this.loading = true;
      this.error = null;
      try {
        console.log('[AdminAuth] Attempting login...', { email });
        const { data } = await axios.post('/api/auth/admin-login', { email, password });
        console.log('[AdminAuth] Login successful:', {
          userId: data.user._id,
          role: data.user.role,
        });
        this.token = data.token;
        this.user = data.user;
        this.isAuthenticated = true;
        localStorage.setItem('token', data.token);
      } catch (error) {
        console.error('[AdminAuth] Login failed:', error);
        if (axios.isAxiosError(error)) {
          console.error('[AdminAuth] Response:', error.response?.data);
          console.error('[AdminAuth] Status:', error.response?.status);
          this.error = error.response?.data?.message || 'Ошибка авторизации';
        } else {
          this.error = error instanceof Error ? error.message : 'Ошибка авторизации';
        }
        throw error;
      } finally {
        this.loading = false;
      }
    },

    async fetchProfile() {
      if (!this.token) {
        console.log('[AdminAuth] No token, skipping profile fetch');
        return;
      }
      try {
        console.log('[AdminAuth] Fetching profile...');
        const { data } = await axios.get('/api/auth/profile', {
          headers: { Authorization: `Bearer ${this.token}` },
        });
        console.log('[AdminAuth] Profile fetched:', { userId: data._id, role: data.role });
        this.user = data;
      } catch (error) {
        console.error('[AdminAuth] Profile fetch failed:', error);
        if (axios.isAxiosError(error)) {
          console.error('[AdminAuth] Response:', error.response?.data);
          console.error('[AdminAuth] Status:', error.response?.status);
        }
        this.logout();
      }
    },

    logout() {
      console.log('[AdminAuth] Logging out...');
      this.token = null;
      this.user = null;
      this.isAuthenticated = false;
      localStorage.removeItem('token');
    },
  },
});
