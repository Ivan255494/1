<template>
  <div class="product-card">
    <div class="product-card__image">
      <img
        v-if="product.image && !imageError"
        :src="product.image"
        :alt="product.name"
        @error="handleImageError"
      />
      <div v-else class="product-card__placeholder">
        <div class="placeholder-content">
          <svg
            width="64"
            height="64"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="1"
          >
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path d="M21 15l-5-5L5 21" />
          </svg>
          <span class="placeholder-text">Фото товара</span>
          <span class="placeholder-hint">Добавьте URL изображения в админке</span>
        </div>
      </div>
    </div>
    <div class="product-card__content">
      <h3 class="product-card__name">{{ product.name }}</h3>
      <p class="product-card__description">{{ product.description }}</p>
      <div class="product-card__footer">
        <span class="product-card__price">{{ formatPrice(product.price) }} ₽</span>
        <BaseButton
          variant="primary"
          size="sm"
          :disabled="product.stock === 0"
          @click="$emit('add-to-cart', product._id)"
        >
          {{ product.stock === 0 ? 'Нет в наличии' : 'В корзину' }}
        </BaseButton>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from 'vue';
import type { Product } from '@start33/shared-types';
import BaseButton from './BaseButton.vue';

defineOptions({
  name: 'ProductCard',
});

defineProps<{
  product: Product;
}>();

defineEmits<{
  'add-to-cart': [productId: string];
}>();

const imageError = ref(false);

const handleImageError = () => {
  imageError.value = true;
};

const formatPrice = (price: number) => {
  return price.toLocaleString('ru-RU');
};
</script>

<style scoped>
.product-card {
  background: var(--color-white, #ffffff);
  border-radius: var(--border-radius-lg, 12px);
  box-shadow: var(--shadow-sm, 0 1px 3px rgba(0, 0, 0, 0.1));
  overflow: hidden;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.product-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md, 0 4px 6px -1px rgba(0, 0, 0, 0.1));
}

.product-card__image {
  aspect-ratio: 4/3;
  overflow: hidden;
  background: var(--color-bg-secondary, #f3f4f6);
}

.product-card__image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.product-card__placeholder {
  width: 100%;
  height: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #f5f5f5 0%, #e8e8e8 100%);
}

.placeholder-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  color: #999;
  text-align: center;
  padding: 16px;
}

.placeholder-text {
  font-size: 14px;
  font-weight: 500;
  color: #666;
}

.placeholder-hint {
  font-size: 11px;
  color: #aaa;
  line-height: 1.4;
}

.product-card__content {
  padding: var(--spacing-md, 16px);
  display: flex;
  flex-direction: column;
  gap: var(--spacing-sm, 12px);
}

.product-card__name {
  margin: 0;
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-text, #1f2937);
  line-height: 1.4;
}

.product-card__description {
  margin: 0;
  font-size: 0.875rem;
  color: var(--color-text-secondary, #6b7280);
  line-height: 1.5;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--spacing-sm, 12px);
  margin-top: auto;
}

.product-card__price {
  font-size: 1.25rem;
  font-weight: 700;
  color: var(--color-primary, #3b82f6);
}
</style>
