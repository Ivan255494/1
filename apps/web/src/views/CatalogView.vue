<template>
  <div class="catalog">
    <div class="container">
      <!-- Заголовок -->
      <div class="catalog-header">
        <div class="header-content">
          <h1 class="catalog-title">Каталог запчастей</h1>
          <p class="catalog-description">
            Широкий выбор качественных автозапчастей для всех марок автомобилей
          </p>
        </div>
        <div class="header-stats">
          <div class="stat">
            <span class="stat-number">{{ products.length }}</span>
            <span class="stat-label">товаров</span>
          </div>
        </div>
      </div>

      <!-- Фильтры и поиск -->
      <div class="catalog-toolbar">
        <div class="search-box">
          <svg
            class="search-icon"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            v-model="searchQuery"
            type="text"
            placeholder="Поиск запчастей..."
            class="search-input"
          />
          <button v-if="searchQuery" class="search-clear" @click="searchQuery = ''">×</button>
        </div>

        <div class="filters">
          <select v-model="selectedCategory" class="filter-select">
            <option value="">Все категории</option>
            <option v-for="cat in categories" :key="cat._id" :value="cat._id">
              {{ cat.name }}
            </option>
          </select>

          <select v-model="sortBy" class="filter-select">
            <option value="name">По названию</option>
            <option value="price-asc">Сначала дешевые</option>
            <option value="price-desc">Сначала дорогие</option>
            <option value="stock">По наличию</option>
          </select>
        </div>
      </div>

      <!-- Результаты -->
      <div class="catalog-results">
        <div class="results-header">
          <p class="results-count">
            Найдено: <strong>{{ filteredProducts.length }}</strong> товаров
          </p>
        </div>

        <!-- Список товаров -->
        <div v-if="filteredProducts.length > 0" :class="['products', viewMode]">
          <div v-for="product in filteredProducts" :key="product._id" class="product-card">
            <router-link :to="`/product/${product._id}`" class="product-link">
              <div class="product-image">
                <img
                  v-if="product.image && !imageErrors[product._id]"
                  :src="product.image"
                  :alt="product.name"
                  @error="handleImageError(product._id)"
                />
                <div v-else class="product-placeholder">
                  <svg
                    width="48"
                    height="48"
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
                <div v-if="product.stock === 0" class="out-of-stock-badge">Нет в наличии</div>
              </div>

              <div class="product-info">
                <h3 class="product-name">{{ product.name }}</h3>
                <p class="product-description">{{ product.description }}</p>
                <div class="product-meta">
                  <span class="product-category">{{ getCategoryName(product.categoryId) }}</span>
                  <span class="product-stock" :class="{ low: product.stock < 10 }"
                    >{{ product.stock }} шт.</span
                  >
                </div>
                <div class="product-footer">
                  <div class="product-price">{{ formatPrice(product.price) }} ₽</div>
                  <button
                    class="add-to-cart-btn"
                    :disabled="product.stock === 0"
                    @click.prevent="addToCart(product._id)"
                  >
                    {{ product.stock === 0 ? 'Нет в наличии' : 'В корзину' }}
                  </button>
                </div>
              </div>
            </router-link>
          </div>
        </div>

        <!-- Пустое состояние -->
        <div v-else class="empty-state">
          <h3>Товары не найдены</h3>
          <p>Попробуйте изменить параметры поиска или фильтры</p>
          <button class="btn btn-outline" @click="resetFilters">Сбросить фильтры</button>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue';
import { useRoute } from 'vue-router';
import axios from 'axios';
import type { Product } from '@start33/shared-types';
import { useCartStore } from '../stores/cart';

interface Category {
  _id: string;
  name: string;
  slug: string;
}

const route = useRoute();
const products = ref<Product[]>([]);
const categories = ref<Category[]>([]);
const searchQuery = ref('');
const selectedCategory = ref('');
const sortBy = ref('name');
const viewMode = ref<'grid' | 'list'>('grid');
const loading = ref(false);
const error = ref<string | null>(null);
const imageErrors = ref<Record<string, boolean>>({});

function handleImageError(productId: string) {
  imageErrors.value[productId] = true;
}

const filteredProducts = computed(() => {
  let result = [...products.value];
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    result = result.filter(
      (p) => p.name.toLowerCase().includes(query) || p.description.toLowerCase().includes(query),
    );
  }
  if (selectedCategory.value) {
    result = result.filter((p) => p.categoryId === selectedCategory.value);
  }
  switch (sortBy.value) {
    case 'price-asc':
      result.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      result.sort((a, b) => b.price - a.price);
      break;
    case 'stock':
      result.sort((a, b) => b.stock - a.stock);
      break;
    default:
      result.sort((a, b) => a.name.localeCompare(b.name));
  }
  return result;
});

function getCategoryName(categoryId: string): string {
  const category = categories.value.find((c) => c._id === categoryId);
  return category?.name || categoryId;
}

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

const cartStore = useCartStore();

function addToCart(productId: string) {
  const product = products.value.find((p) => p._id === productId);
  if (product) {
    cartStore.addToCart(product);
  }
}

function resetFilters() {
  searchQuery.value = '';
  selectedCategory.value = '';
  sortBy.value = 'name';
}

async function loadData() {
  loading.value = true;
  error.value = null;

  try {
    const [productsRes, categoriesRes] = await Promise.all([
      axios.get('/api/products'),
      axios.get('/api/categories'),
    ]);

    // Handle paginated response for products
    if (productsRes.data && Array.isArray(productsRes.data.data)) {
      products.value = productsRes.data.data;
    } else if (Array.isArray(productsRes.data)) {
      products.value = productsRes.data;
    } else {
      products.value = [];
    }

    // Handle categories response
    if (Array.isArray(categoriesRes.data)) {
      categories.value = categoriesRes.data;
    } else {
      categories.value = [];
    }

    // Apply query parameters
    if (route.query.search) {
      searchQuery.value = route.query.search as string;
    }

    if (route.query.category) {
      const categorySlug = route.query.category as string;
      // Find category by slug or name
      const category = categories.value.find(
        (c) => c.slug === categorySlug || c.name.toLowerCase().includes(categorySlug),
      );
      if (category) {
        selectedCategory.value = category._id;
      }
    }
  } catch (err) {
    console.error('Error loading catalog data:', err);
    error.value = 'Ошибка загрузки данных каталога';
    products.value = [];
    categories.value = [];
  } finally {
    loading.value = false;
  }
}

// Watch for route changes to update filters
watch(
  () => route.query,
  (newQuery) => {
    if (newQuery.search !== undefined) {
      searchQuery.value = (newQuery.search as string) || '';
    }
    if (newQuery.category !== undefined) {
      const categorySlug = newQuery.category as string;
      const category = categories.value.find(
        (c) => c.slug === categorySlug || c.name.toLowerCase().includes(categorySlug),
      );
      selectedCategory.value = category?._id || '';
    }
  },
  { immediate: true },
);

onMounted(() => {
  loadData();
});
</script>

<style lang="scss" scoped>
.catalog {
  padding: var(--spacing-8) 0;
  min-height: 100vh;
}

.catalog-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-8);
  padding-bottom: var(--spacing-6);
  border-bottom: 1px solid var(--color-border);
}

.catalog-title {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-2);
}

.catalog-description {
  color: var(--color-text-secondary);
  font-size: var(--font-size-lg);
}

.catalog-toolbar {
  display: flex;
  gap: var(--spacing-4);
  margin-bottom: var(--spacing-6);
}

.search-box {
  position: relative;
  flex: 1;
  min-width: 250px;
}

.search-icon {
  position: absolute;
  left: var(--spacing-3);
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-text-tertiary);
}

.search-input {
  width: 100%;
  padding: var(--spacing-3) var(--spacing-4);
  padding-left: calc(var(--spacing-3) + 20px + var(--spacing-2));
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-text);
}

.search-input:focus {
  outline: none;
  border-color: var(--color-primary);
}

.search-clear {
  position: absolute;
  right: var(--spacing-3);
  top: 50%;
  transform: translateY(-50%);
  background: none;
  border: none;
  color: var(--color-text-tertiary);
  cursor: pointer;
  font-size: var(--font-size-lg);
}

.filters {
  display: flex;
  gap: var(--spacing-3);
}

.filter-select {
  padding: var(--spacing-3) var(--spacing-4);
  font-size: var(--font-size-sm);
  border: 2px solid var(--color-border);
  border-radius: var(--radius-lg);
  background: var(--color-surface);
  color: var(--color-text);
  cursor: pointer;
}

.catalog-results {
  margin-top: var(--spacing-6);
}

.results-header {
  margin-bottom: var(--spacing-6);
}

.results-count {
  color: var(--color-text-secondary);
}

.products {
  display: grid;
  gap: var(--spacing-6);
}

.products.grid {
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
}

.product-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  overflow: hidden;
  transition: all var(--transition-base);
}

.product-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
  border-color: var(--color-primary);
}

.product-link {
  text-decoration: none;
  color: inherit;
  display: block;
}

.product-image {
  position: relative;
  height: 220px;
  background: var(--color-bg-secondary);
  overflow: hidden;
}

.product-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-tertiary);
}

.out-of-stock-badge {
  position: absolute;
  top: var(--spacing-3);
  right: var(--spacing-3);
  background: var(--color-danger);
  color: white;
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  font-size: var(--font-size-xs);
  font-weight: var(--font-weight-semibold);
}

.product-info {
  padding: var(--spacing-5);
}

.product-name {
  font-size: var(--font-size-lg);
  margin-bottom: var(--spacing-2);
  line-height: var(--line-height-snug);
}

.product-description {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-4);
  line-height: var(--line-height-relaxed);
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-meta {
  display: flex;
  justify-content: space-between;
  margin-bottom: var(--spacing-4);
}

.product-category {
  font-size: var(--font-size-xs);
  color: var(--color-primary);
  background: rgba(230, 57, 70, 0.1);
  padding: var(--spacing-1) var(--spacing-2);
  border-radius: var(--radius-md);
}

.product-stock {
  font-size: var(--font-size-xs);
  color: var(--color-success);
}

.product-stock.low {
  color: var(--color-warning);
}

.product-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: var(--spacing-3);
}

.product-price {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
}

.add-to-cart-btn {
  padding: var(--spacing-2) var(--spacing-4);
  background: var(--gradient-primary);
  color: white;
  border: none;
  border-radius: var(--radius-lg);
  font-weight: var(--font-weight-semibold);
  font-size: var(--font-size-sm);
  cursor: pointer;
  transition: all var(--transition-fast);
}

.add-to-cart-btn:hover:not(:disabled) {
  box-shadow: var(--shadow-colored);
  transform: translateY(-1px);
}

.add-to-cart-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-16) var(--spacing-8);
  color: var(--color-text-secondary);
}

.empty-state h3 {
  font-size: var(--font-size-xl);
  margin-bottom: var(--spacing-2);
  color: var(--color-text);
}

.empty-state p {
  margin-bottom: var(--spacing-6);
}
</style>
