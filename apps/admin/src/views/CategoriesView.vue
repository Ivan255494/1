<template>
  <div class="categories">
    <div class="page-header">
      <div>
        <h1>Управление категориями</h1>
        <p class="page-subtitle">Всего категорий: {{ categories.length }}</p>
      </div>
      <button
        class="btn btn-primary"
        @click="
          showModal = true;
          editingCategory = null;
          resetForm();
        "
      >
        + Добавить категорию
      </button>
    </div>

    <div class="categories-list">
      <div v-for="category in categories" :key="category._id" class="category-card">
        <div class="category-info">
          <h3>{{ category.name }}</h3>
          <p class="category-slug">Slug: {{ category.slug }}</p>
          <p v-if="category.description" class="category-description">{{ category.description }}</p>
        </div>
        <div class="category-actions">
          <button class="btn btn-sm btn-outline" @click="editCategory(category)">
            Редактировать
          </button>
          <button class="btn btn-sm btn-danger" @click="deleteCategory(category._id)">
            Удалить
          </button>
        </div>
      </div>
    </div>

    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal">
        <h2>{{ editingCategory ? 'Редактировать категорию' : 'Добавить категорию' }}</h2>
        <form @submit.prevent="saveCategory">
          <div class="form-group">
            <label>Название</label>
            <input v-model="form.name" type="text" required />
          </div>
          <div class="form-group">
            <label>Описание</label>
            <textarea v-model="form.description" rows="3" />
          </div>
          <div class="modal-actions">
            <button type="button" class="btn btn-outline" @click="showModal = false">Отмена</button>
            <button type="submit" class="btn btn-primary" :disabled="saving">
              {{ saving ? 'Сохранение...' : 'Сохранить' }}
            </button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import type { Category, CreateCategoryDto } from '@start33/shared-types';

const categories = ref<Category[]>([]);
const showModal = ref(false);
const editingCategory = ref<Category | null>(null);
const saving = ref(false);

const form = ref<CreateCategoryDto>({ name: '', description: '' });

function resetForm() {
  form.value = { name: '', description: '' };
}

function editCategory(category: Category) {
  editingCategory.value = category;
  form.value = { name: category.name, description: category.description || '' };
  showModal.value = true;
}

async function fetchData() {
  const token = localStorage.getItem('token');
  const { data } = await axios.get('/api/categories', {
    headers: { Authorization: `Bearer ${token}` },
  });
  categories.value = data;
}

async function saveCategory() {
  saving.value = true;
  try {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    if (editingCategory.value) {
      await axios.put(`/api/categories/${editingCategory.value._id}`, form.value, { headers });
    } else {
      await axios.post('/api/categories', form.value, { headers });
    }

    showModal.value = false;
    await fetchData();
  } catch {
    window.alert('Ошибка сохранения категории');
  } finally {
    saving.value = false;
  }
}

async function deleteCategory(id: string) {
  if (!window.confirm('Удалить категорию?')) return;
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`/api/categories/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    await fetchData();
  } catch {
    window.alert('Ошибка удаления категории');
  }
}

onMounted(fetchData);
</script>

<style scoped>
.categories {
  padding: var(--spacing-6);
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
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

.categories-list {
  display: grid;
  gap: var(--spacing-4);
}

.category-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
}

.category-info h3 {
  margin: 0 0 var(--spacing-1);
}

.category-slug {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0 0 var(--spacing-1);
}

.category-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0;
}

.category-actions {
  display: flex;
  gap: var(--spacing-2);
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
}

.modal {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  padding: var(--spacing-6);
  width: 100%;
  max-width: 450px;
}

.modal h2 {
  margin: 0 0 var(--spacing-4);
}

.form-group {
  margin-bottom: var(--spacing-4);
}

.form-group label {
  display: block;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  margin-bottom: var(--spacing-1);
}

.form-group input,
.form-group textarea {
  width: 100%;
  padding: var(--spacing-2) var(--spacing-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
}

.modal-actions {
  display: flex;
  gap: var(--spacing-3);
  justify-content: flex-end;
  margin-top: var(--spacing-6);
}

.btn-danger {
  background: var(--color-danger);
  color: white;
  border: none;
}

.btn-danger:hover {
  background: #dc2626;
}
</style>
