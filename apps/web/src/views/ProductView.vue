<template>
  <div class="product-view">
    <div class="container">
      <div v-if="loading" class="loading">
        <div class="spinner" />
        <p>Загрузка товара...</p>
      </div>

      <div v-else-if="!product" class="error">
        <h2>Товар не найден</h2>
        <p>Запрашиваемый товар не существует или был удален</p>
        <router-link to="/catalog" class="btn btn-primary">Вернуться в каталог</router-link>
      </div>

      <div v-else class="product-content">
        <!-- Хлебные крошки -->
        <nav class="breadcrumbs">
          <router-link to="/">Главная</router-link>
          <span class="separator">/</span>
          <router-link to="/catalog">Каталог</router-link>
          <span class="separator">/</span>
          <span class="current">{{ product.name }}</span>
        </nav>

        <div class="product-layout">
          <!-- Изображение товара -->
          <div class="product-gallery">
            <div class="main-image">
              <img v-if="product.image" :src="product.image" :alt="product.name" />
              <div v-else class="image-placeholder">
                <svg
                  width="120"
                  height="120"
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
          </div>

          <!-- Информация о товаре -->
          <div class="product-info">
            <h1 class="product-name">{{ product.name }}</h1>

            <div class="product-meta">
              <span class="product-category">{{ getCategoryName(product.categoryId) }}</span>
              <span class="product-stock" :class="{ low: product.stock < 10 }">
                {{ product.stock }} шт. в наличии
              </span>
            </div>

            <div class="product-price">{{ formatPrice(product.price) }} ₽</div>

            <div class="product-description">
              <h3>Описание</h3>
              <p>{{ product.description }}</p>
            </div>

            <div class="product-actions">
              <div class="quantity-selector">
                <button :disabled="quantity <= 1" class="qty-btn" @click="decrementQuantity">
                  -
                </button>
                <input
                  v-model.number="quantity"
                  type="number"
                  min="1"
                  :max="product.stock"
                  class="qty-input"
                />
                <button
                  :disabled="quantity >= product.stock"
                  class="qty-btn"
                  @click="incrementQuantity"
                >
                  +
                </button>
              </div>
              <button class="add-to-cart-btn" :disabled="product.stock === 0" @click="addToCart">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
                {{ product.stock === 0 ? 'Нет в наличии' : 'В корзину' }}
              </button>
            </div>

            <div class="product-features">
              <div class="feature">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>Гарантия качества</span>
              </div>
              <div class="feature">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="1" y="3" width="15" height="13" />
                  <polygon points="16 8 20 8 23 11 23 16 16 16 16 8" />
                  <circle cx="5.5" cy="18.5" r="2.5" />
                  <circle cx="18.5" cy="18.5" r="2.5" />
                </svg>
                <span>Доставка по России</span>
              </div>
              <div class="feature">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <polyline points="20 12 20 22 4 22 4 12" />
                  <rect x="2" y="7" width="20" height="5" />
                  <line x1="12" y1="22" x2="12" y2="7" />
                  <path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z" />
                  <path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z" />
                </svg>
                <span>Подарочная упаковка</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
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
const cartStore = useCartStore();

const product = ref<Product | null>(null);
const categories = ref<Category[]>([]);
const loading = ref(true);
const quantity = ref(1);

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function getCategoryName(categoryId: string): string {
  const category = categories.value.find((c) => c._id === categoryId);
  return category?.name || categoryId;
}

function incrementQuantity() {
  if (product.value && quantity.value < product.value.stock) {
    quantity.value++;
  }
}

function decrementQuantity() {
  if (quantity.value > 1) {
    quantity.value--;
  }
}

function addToCart() {
  if (product.value) {
    for (let i = 0; i < quantity.value; i++) {
      cartStore.addToCart(product.value);
    }
  }
}

onMounted(async () => {
  try {
    const productId = route.params.id as string;
    const [productRes, categoriesRes] = await Promise.all([
      axios.get(`/api/products/${productId}`),
      axios.get('/api/categories'),
    ]);
    product.value = productRes.data;
    categories.value = categoriesRes.data;
  } catch {
    // Error loading product
  } finally {
    loading.value = false;
  }
});
</script>

<style lang="scss" scoped>
.product-view {
  padding: var(--spacing-8) 0;
  min-height: 100vh;
}

.loading,
.error {
  text-align: center;
  padding: var(--spacing-16) var(--spacing-8);
}

.spinner {
  width: 48px;
  height: 48px;
  border: 3px solid var(--color-border);
  border-top-color: var(--color-primary);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto var(--spacing-4);
}

@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}

.error h2 {
  font-size: var(--font-size-2xl);
  margin-bottom: var(--spacing-2);
}

.error p {
  color: var(--color-text-secondary);
  margin-bottom: var(--spacing-6);
}

.breadcrumbs {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  margin-bottom: var(--spacing-8);
  font-size: var(--font-size-sm);

  a {
    color: var(--color-text-secondary);
    text-decoration: none;

    &:hover {
      color: var(--color-primary);
    }
  }

  .separator {
    color: var(--color-text-tertiary);
  }

  .current {
    color: var(--color-text);
  }
}

.product-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-8);

  @media (min-width: 1024px) {
    grid-template-columns: 1fr 1fr;
  }
}

.product-gallery {
  .main-image {
    aspect-ratio: 1;
    border-radius: var(--radius-xl);
    overflow: hidden;
    background: var(--color-bg-secondary);

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }

    .image-placeholder {
      width: 100%;
      height: 100%;
      display: flex;
      align-items: center;
      justify-content: center;
      color: var(--color-text-tertiary);
    }
  }
}

.product-info {
  .product-name {
    font-size: var(--font-size-3xl);
    margin-bottom: var(--spacing-4);
    line-height: var(--line-height-tight);
  }

  .product-meta {
    display: flex;
    gap: var(--spacing-4);
    margin-bottom: var(--spacing-4);
  }

  .product-category {
    font-size: var(--font-size-sm);
    color: var(--color-primary);
    background: rgba(230, 57, 70, 0.1);
    padding: var(--spacing-1) var(--spacing-3);
    border-radius: var(--radius-full);
  }

  .product-stock {
    font-size: var(--font-size-sm);
    color: var(--color-success);

    &.low {
      color: var(--color-warning);
    }
  }

  .product-price {
    font-size: var(--font-size-4xl);
    font-weight: var(--font-weight-bold);
    color: var(--color-primary);
    margin-bottom: var(--spacing-6);
  }

  .product-description {
    margin-bottom: var(--spacing-6);

    h3 {
      font-size: var(--font-size-lg);
      margin-bottom: var(--spacing-2);
    }

    p {
      color: var(--color-text-secondary);
      line-height: var(--line-height-relaxed);
    }
  }

  .product-actions {
    display: flex;
    gap: var(--spacing-4);
    margin-bottom: var(--spacing-8);

    @media (max-width: 480px) {
      flex-direction: column;
    }
  }

  .quantity-selector {
    display: flex;
    align-items: center;
    border: 2px solid var(--color-border);
    border-radius: var(--radius-lg);
    overflow: hidden;

    .qty-btn {
      width: 44px;
      height: 44px;
      border: none;
      background: var(--color-surface);
      cursor: pointer;
      font-size: var(--font-size-lg);
      transition: background var(--transition-fast);

      &:hover:not(:disabled) {
        background: var(--color-bg-secondary);
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }

    .qty-input {
      width: 60px;
      height: 44px;
      border: none;
      text-align: center;
      font-size: var(--font-size-lg);
      font-weight: var(--font-weight-semibold);
      background: var(--color-surface);

      &::-webkit-inner-spin-button,
      &::-webkit-outer-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
    }
  }

  .add-to-cart-btn {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: var(--spacing-2);
    padding: var(--spacing-3) var(--spacing-6);
    background: var(--gradient-primary);
    color: white;
    border: none;
    border-radius: var(--radius-lg);
    font-size: var(--font-size-lg);
    font-weight: var(--font-weight-semibold);
    cursor: pointer;
    transition: all var(--transition-fast);

    &:hover:not(:disabled) {
      box-shadow: var(--shadow-colored);
      transform: translateY(-2px);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }
  }

  .product-features {
    display: flex;
    flex-direction: column;
    gap: var(--spacing-3);

    .feature {
      display: flex;
      align-items: center;
      gap: var(--spacing-3);
      color: var(--color-text-secondary);
      font-size: var(--font-size-sm);

      svg {
        color: var(--color-primary);
        flex-shrink: 0;
      }
    }
  }
}
</style>
