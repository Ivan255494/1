<template>
  <div class="users">
    <div class="page-header">
      <div>
        <h1>Управление пользователями</h1>
        <p class="page-subtitle">Всего пользователей: {{ total }}</p>
      </div>
    </div>

    <div class="users-list">
      <div v-for="user in users" :key="user._id" class="user-card">
        <div class="user-avatar">{{ user.firstName.charAt(0) }}{{ user.lastName.charAt(0) }}</div>
        <div class="user-info">
          <h3>{{ user.firstName }} {{ user.lastName }}</h3>
          <p class="user-email">{{ user.email }}</p>
          <p class="user-date">
            Регистрация: {{ new Date(user.createdAt).toLocaleDateString('ru-RU') }}
          </p>
        </div>
        <div class="user-actions">
          <select
            class="role-select"
            :value="user.role"
            :disabled="user.role === 'admin'"
            @change="
              updateRole(
                user._id,
                ($event.target as HTMLSelectElement).value as 'admin' | 'customer',
              )
            "
          >
            <option value="customer">Клиент</option>
            <option value="admin">Администратор</option>
          </select>
        </div>
      </div>
    </div>

    <div v-if="totalPages > 1" class="pagination">
      <button class="btn btn-outline" :disabled="page === 1" @click="loadPage(page - 1)">
        Назад
      </button>
      <span>Страница {{ page }} из {{ totalPages }}</span>
      <button class="btn btn-outline" :disabled="page === totalPages" @click="loadPage(page + 1)">
        Далее
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import type { UserWithoutPassword } from '@start33/shared-types';

const users = ref<UserWithoutPassword[]>([]);
const total = ref(0);
const page = ref(1);
const totalPages = ref(1);

async function fetchData(p = 1) {
  const token = localStorage.getItem('token');
  const { data } = await axios.get('/api/users', {
    params: { page: p, limit: 10 },
    headers: { Authorization: `Bearer ${token}` },
  });
  users.value = data.data;
  total.value = data.total;
  page.value = data.page;
  totalPages.value = data.totalPages;
}

async function loadPage(p: number) {
  await fetchData(p);
}

async function updateRole(id: string, role: 'admin' | 'customer') {
  try {
    const token = localStorage.getItem('token');
    await axios.put(
      `/api/users/${id}/role`,
      { role },
      { headers: { Authorization: `Bearer ${token}` } },
    );
    await fetchData(page.value);
  } catch {
    window.alert('Ошибка обновления роли');
  }
}

onMounted(() => fetchData());
</script>

<style scoped>
.users {
  padding: var(--spacing-6);
}

.page-header {
  margin-bottom: var(--spacing-6);
}

.page-header h1 {
  margin: 0;
  font-size: var(--font-size-2xl);
}

.page-subtitle {
  color: var(--color-text-secondary);
  margin: var(--spacing-1) 0 0;
}

.users-list {
  display: grid;
  gap: var(--spacing-4);
}

.user-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.user-avatar {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-full);
  background: var(--color-primary);
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-sm);
  flex-shrink: 0;
}

.user-info {
  flex: 1;
}

.user-info h3 {
  margin: 0 0 var(--spacing-1);
  font-size: var(--font-size-lg);
}

.user-email {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0 0 var(--spacing-1);
}

.user-date {
  font-size: var(--font-size-xs);
  color: var(--color-text-tertiary);
  margin: 0;
}

.role-select {
  padding: var(--spacing-2) var(--spacing-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  cursor: pointer;
}

.role-select:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-4);
  margin-top: var(--spacing-6);
}
</style>
