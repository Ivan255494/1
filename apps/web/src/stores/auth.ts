import { defineStore } from 'pinia';
import { ref } from 'vue';
import axios from 'axios';
import type { UserWithoutPassword } from '@start33/shared-types';

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UserWithoutPassword | null>(null);
  const token = ref<string | null>(localStorage.getItem('token'));

  function initFromStorage() {
    token.value = localStorage.getItem('token');
  }

  async function login(email: string, password: string) {
    const { data } = await axios.post('/api/auth/login', { email, password });
    user.value = data.user;
    token.value = data.token;
    localStorage.setItem('token', data.token);
  }

  async function register(email: string, password: string, firstName: string, lastName: string) {
    const { data } = await axios.post('/api/auth/register', {
      email,
      password,
      firstName,
      lastName,
    });
    user.value = data.user;
    token.value = data.token;
    localStorage.setItem('token', data.token);
  }

  function logout() {
    user.value = null;
    token.value = null;
    localStorage.removeItem('token');
  }

  return { user, token, initFromStorage, login, register, logout };
});
