<template>
  <div class="orders">
    <div class="page-header">
      <div>
        <h1>Управление заказами</h1>
        <p class="page-subtitle">Всего заказов: {{ total }}</p>
      </div>
    </div>

    <div v-if="loading" class="loading-state">
      <div class="spinner" />
      <p>Загрузка заказов...</p>
    </div>

    <div v-else-if="error" class="error-state">
      <p>{{ error }}</p>
      <p
        v-if="error.includes('авторизац') || error.includes('401') || error.includes('403')"
        class="error-hint"
      >
        Пожалуйста, войдите в админ панель заново
      </p>
      <button class="btn btn-primary" @click="handleError">
        {{
          error.includes('авторизац') || error.includes('401') || error.includes('403')
            ? 'Войти'
            : 'Повторить'
        }}
      </button>
    </div>

    <div v-else-if="orders.length === 0" class="empty-state">
      <p>Заказов пока нет</p>
    </div>

    <div v-else class="orders-list">
      <div v-for="order in orders" :key="order._id" class="order-card">
        <div class="order-header">
          <span class="order-id">#{{ order._id.slice(-6) }}</span>
          <span :class="['order-status', order.status]">{{ getStatusName(order.status) }}</span>
        </div>
        <div class="order-body">
          <p class="order-date">{{ new Date(order.createdAt).toLocaleString('ru-RU') }}</p>
          <p class="order-amount">{{ formatPrice(order.totalAmount) }} ₽</p>
          <div class="order-items">
            <div v-for="item in order.items" :key="item.productId" class="order-item-row">
              <span>{{ item.productName }}</span>
              <span>{{ item.quantity }} × {{ formatPrice(item.price) }} ₽</span>
            </div>
          </div>
        </div>
        <div class="order-footer">
          <div class="order-address">
            <strong>Адрес доставки:</strong>
            {{ order.shippingAddress.city }}, {{ order.shippingAddress.street }}
          </div>
          <div class="order-actions">
            <select
              class="status-select"
              :value="order.status"
              @change="updateStatus(order._id, ($event.target as HTMLSelectElement).value)"
            >
              <option value="pending">Ожидает</option>
              <option value="confirmed">Подтвержден</option>
              <option value="processing">В обработке</option>
              <option value="shipped">Отправлен</option>
              <option value="delivered">Доставлен</option>
              <option value="cancelled">Отменен</option>
            </select>
          </div>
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
import { computed, onMounted } from 'vue';
import { useOrdersStore } from '../stores/orders';

const ordersStore = useOrdersStore();

const orders = computed(() => ordersStore.orders);
const total = computed(() => ordersStore.total);
const page = computed(() => ordersStore.page);
const totalPages = computed(() => ordersStore.totalPages);
const loading = computed(() => ordersStore.loading);
const error = computed(() => ordersStore.error);

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

function getStatusName(status: string): string {
  const names: Record<string, string> = {
    pending: 'Ожидает',
    confirmed: 'Подтвержден',
    processing: 'В обработке',
    shipped: 'Отправлен',
    delivered: 'Доставлен',
    cancelled: 'Отменен',
  };
  return names[status] || status;
}

async function fetchData(p = 1) {
  await ordersStore.fetchOrders(p, 10);
}

async function loadPage(p: number) {
  await fetchData(p);
}

async function updateStatus(id: string, status: string) {
  try {
    await ordersStore.updateOrderStatus(id, {
      status: status as
        | 'pending'
        | 'confirmed'
        | 'processing'
        | 'shipped'
        | 'delivered'
        | 'cancelled',
    });
    await fetchData(page.value);
  } catch {
    window.alert('Ошибка обновления статуса');
  }
}

function handleError() {
  if (
    error.value?.includes('авторизац') ||
    error.value?.includes('401') ||
    error.value?.includes('403')
  ) {
    window.location.href = '/login';
  } else {
    fetchData();
  }
}

onMounted(() => fetchData());
</script>

<style scoped>
.orders {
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

.orders-list {
  display: grid;
  gap: var(--spacing-4);
}

.order-card {
  background: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-lg);
  overflow: hidden;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-4);
  background: var(--color-bg-secondary);
}

.order-id {
  font-weight: var(--font-weight-bold);
  font-size: var(--font-size-lg);
}

.order-status {
  font-size: var(--font-size-sm);
  padding: var(--spacing-1) var(--spacing-3);
  border-radius: var(--radius-full);
  font-weight: var(--font-weight-medium);

  &.pending {
    background: rgba(245, 158, 11, 0.1);
    color: var(--color-warning);
  }
  &.confirmed {
    background: rgba(59, 130, 246, 0.1);
    color: var(--color-info);
  }
  &.processing {
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
  }
  &.shipped {
    background: rgba(16, 185, 129, 0.1);
    color: var(--color-success);
  }
  &.delivered {
    background: rgba(16, 185, 129, 0.2);
    color: var(--color-success);
  }
  &.cancelled {
    background: rgba(239, 68, 68, 0.1);
    color: var(--color-danger);
  }
}

.order-body {
  padding: var(--spacing-4);
}

.order-date {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
  margin: 0 0 var(--spacing-2);
}

.order-amount {
  font-size: var(--font-size-xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-primary);
  margin: 0 0 var(--spacing-3);
}

.order-items {
  border-top: 1px solid var(--color-border);
  padding-top: var(--spacing-3);
}

.order-item-row {
  display: flex;
  justify-content: space-between;
  padding: var(--spacing-1) 0;
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-4);
  border-top: 1px solid var(--color-border);
}

.order-address {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.status-select {
  padding: var(--spacing-2) var(--spacing-3);
  border: 1px solid var(--color-border);
  border-radius: var(--radius-md);
  font-size: var(--font-size-sm);
  cursor: pointer;
}

.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: var(--spacing-4);
  margin-top: var(--spacing-6);
}

.loading-state,
.error-state,
.empty-state {
  text-align: center;
  padding: var(--spacing-12);
  color: var(--color-text-secondary);
}

.spinner {
  width: 40px;
  height: 40px;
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

.error-state p {
  color: var(--color-danger);
  margin-bottom: var(--spacing-4);
}
</style>
