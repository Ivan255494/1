<template>
  <div class="products">
    <div class="page-header">
      <div>
        <h1>Управление товарами</h1>
        <p class="page-subtitle">Всего товаров: {{ total }}</p>
      </div>
      <button
        class="btn btn-primary"
        @click="
          showModal = true;
          editingProduct = null;
          resetForm();
        "
      >
        + Добавить товар
      </button>
    </div>

    <!-- Список товаров -->
    <div class="products-list">
      <div v-for="product in products" :key="product._id" class="product-card">
        <div class="product-image">
          <img v-if="product.image" :src="product.image" :alt="product.name" />
          <div v-else class="product-placeholder">
            <svg
              width="32"
              height="32"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="1"
            >
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path d="M21 15l-5-5L5 21" />
            </svg>
          </div>
        </div>
        <div class="product-info">
          <h3>{{ product.name }}</h3>
          <p class="product-description">{{ product.description }}</p>
          <div class="product-meta">
            <span class="product-price">{{ formatPrice(product.price) }} ₽</span>
            <span class="product-stock">{{ product.stock }} шт.</span>
            <span :class="['product-status', product.isActive ? 'active' : 'inactive']">
              {{ product.isActive ? 'Активен' : 'Неактивен' }}
            </span>
          </div>
        </div>
        <div class="product-actions">
          <button class="btn btn-sm btn-outline" @click="editProduct(product)">
            Редактировать
          </button>
          <button class="btn btn-sm btn-danger" @click="deleteProduct(product._id)">Удалить</button>
        </div>
      </div>
    </div>

    <!-- Модальное окно -->
    <div v-if="showModal" class="modal-overlay" @click.self="showModal = false">
      <div class="modal">
        <h2>{{ editingProduct ? 'Редактировать товар' : 'Добавить товар' }}</h2>
        <form @submit.prevent="saveProduct">
          <div class="form-group">
            <label>Название</label>
            <input v-model="form.name" type="text" required />
          </div>
          <div class="form-group">
            <label>Описание</label>
            <textarea v-model="form.description" rows="3" required />
          </div>
          <div class="form-row">
            <div class="form-group">
              <label>Цена (₽)</label>
              <input v-model.number="form.price" type="number" min="0" required />
            </div>
            <div class="form-group">
              <label>На складе</label>
              <input v-model.number="form.stock" type="number" min="0" required />
            </div>
          </div>
          <div class="form-group">
            <label>Категория</label>
            <select v-model="form.categoryId" required>
              <option value="">Выберите категорию</option>
              <option v-for="cat in categories" :key="cat._id" :value="cat._id">
                {{ cat.name }}
              </option>
            </select>
          </div>
          <div class="form-group">
            <label>URL изображения</label>
            <input v-model="form.image" type="url" placeholder="https://..." />
          </div>
          <div class="form-group">
            <label>
              <input v-model="form.isActive" type="checkbox" />
              Активен
            </label>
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
import type { Product, Category, CreateProductDto } from '@start33/shared-types';

const products = ref<Product[]>([]);
const categories = ref<Category[]>([]);
const total = ref(0);
const showModal = ref(false);
const editingProduct = ref<Product | null>(null);
const saving = ref(false);

const form = ref<CreateProductDto>({
  name: '',
  description: '',
  price: 0,
  stock: 0,
  categoryId: '',
  image: '',
  isActive: true,
});

function resetForm() {
  form.value = {
    name: '',
    description: '',
    price: 0,
    stock: 0,
    categoryId: '',
    image: '',
    isActive: true,
  };
}

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

async function fetchData() {
  const token = localStorage.getItem('token');
  const headers = { Authorization: `Bearer ${token}` };
  const [productsRes, categoriesRes] = await Promise.all([
    axios.get('/api/products', { headers }),
    axios.get('/api/categories', { headers }),
  ]);
  products.value = productsRes.data.data;
  total.value = productsRes.data.total;
  categories.value = categoriesRes.data;
}

function editProduct(product: Product) {
  editingProduct.value = product;
  form.value = {
    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    categoryId: product.categoryId,
    image: product.image,
    isActive: product.isActive,
  };
  showModal.value = true;
}

async function saveProduct() {
  saving.value = true;
  try {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    if (editingProduct.value) {
      await axios.put(`/api/products/${editingProduct.value._id}`, form.value, { headers });
    } else {
      await axios.post('/api/products', form.value, { headers });
    }

    showModal.value = false;
    await fetchData();
  } catch {
    window.alert('Ошибка сохранения товара');
  } finally {
    saving.value = false;
  }
}

async function deleteProduct(id: string) {
  if (!window.confirm('Удалить товар?')) return;
  try {
    const token = localStorage.getItem('token');
    await axios.delete(`/api/products/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    await fetchData();
  } catch {
    window.alert('Ошибка удаления товара');
  }
}

onMounted(fetchData);
</script>

<style scoped>
.products {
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

.products-list {
  display: grid;
  gap: var(--spacing-4);
}

.product-card {
  display: grid;
  grid-template-columns: 80px 1fr auto;
  gap: var(--spacing-4);
  padding: var(--spacing-4);
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  align-items: center;
}

.product-image {
  width: 80px;
  height: 80px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg-secondary);

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
}

.product-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
}

.product-info h3 {
  margin: 0 0 var(--spacing-1);
  font-size: var(--font-size-lg);
}

.product-description {
  color: var(--color-text-secondary);
  font-size: var(--font-size-sm);
  margin: 0 0 var(--spacing-2);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-meta {
  display: flex;
  gap: var(--spacing-3);
  align-items: center;
}

.product-price {
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.product-stock {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.product-status {
  font-size: var(--font-size-xs);
  padding: var(--spacing-1) var(--spacing-2);
  border-radius: var(--radius-full);

  &.active {
    background: rgba(16, 185, 129, 0.1);
    color: var(--color-success);
  }

  &.inactive {
    background: rgba(239, 68, 68, 0.1);
    color: var(--color-danger);
  }
}

.product-actions {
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
  max-width: 500px;
  max-height: 90vh;
  overflow-y: auto;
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
.form-group textarea,
.form-group select {
  width: 100%;
  padding: var(--spacing-2) var(--spacing-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-base);
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--spacing-4);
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
