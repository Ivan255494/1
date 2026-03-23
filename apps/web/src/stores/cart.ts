import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import axios from 'axios';
import type { Product } from '@start33/shared-types';

export interface CartItem {
  product: Product;
  quantity: number;
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([]);
  const isLoading = ref(false);

  // Загрузка корзины из localStorage
  function loadFromStorage() {
    const saved = localStorage.getItem('cart');
    if (saved) {
      try {
        items.value = JSON.parse(saved);
      } catch {
        items.value = [];
      }
    }
  }

  // Сохранение корзины в localStorage
  function saveToStorage() {
    localStorage.setItem('cart', JSON.stringify(items.value));
  }

  // Computed
  const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));

  const subtotal = computed(() =>
    items.value.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
  );

  const deliveryPrice = computed(() => (subtotal.value >= 5000 ? 0 : 300));

  const total = computed(() => subtotal.value + deliveryPrice.value);

  // Actions
  function addToCart(product: Product, quantity = 1) {
    const existingItem = items.value.find((item) => item.product._id === product._id);

    if (existingItem) {
      if (existingItem.quantity + quantity <= product.stock) {
        existingItem.quantity += quantity;
      }
    } else {
      items.value.push({ product, quantity });
    }

    saveToStorage();
  }

  function removeFromCart(productId: string) {
    const index = items.value.findIndex((item) => item.product._id === productId);
    if (index !== -1) {
      items.value.splice(index, 1);
      saveToStorage();
    }
  }

  function updateQuantity(productId: string, quantity: number) {
    const item = items.value.find((item) => item.product._id === productId);
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId);
      } else if (quantity <= item.product.stock) {
        item.quantity = quantity;
        saveToStorage();
      }
    }
  }

  function clearCart() {
    items.value = [];
    localStorage.removeItem('cart');
  }

  async function checkout(shippingAddress: {
    street: string;
    city: string;
    zipCode: string;
    country: string;
  }) {
    isLoading.value = true;
    try {
      const token = localStorage.getItem('token');
      const orderData = {
        items: items.value.map((item) => ({
          productId: item.product._id,
          quantity: item.quantity,
        })),
        shippingAddress,
      };

      const { data } = await axios.post('/api/orders', orderData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      clearCart();
      return data;
    } finally {
      isLoading.value = false;
    }
  }

  // Initialize
  loadFromStorage();

  return {
    items,
    isLoading,
    totalItems,
    subtotal,
    deliveryPrice,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    checkout,
    loadFromStorage,
  };
});
