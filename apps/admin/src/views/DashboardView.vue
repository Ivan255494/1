<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <div class="header-content">
        <h1 class="dashboard-title">Панель управления</h1>
        <p class="dashboard-subtitle">Добро пожаловать в админ-панель Старт33</p>
      </div>
      <div class="header-actions">
        <router-link to="/products" class="btn btn-primary">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="12" y1="5" x2="12" y2="19" />
            <line x1="5" y1="12" x2="19" y2="12" />
          </svg>
          Добавить товар
        </router-link>
      </div>
    </div>

    <!-- Статистика -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon products">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
            <line x1="3" y1="6" x2="21" y2="6" />
            <path d="M16 10a4 4 0 0 1-8 0" />
          </svg>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.products }}</span>
          <span class="stat-label">Товаров</span>
        </div>
        <div class="stat-trend up">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
          +12%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon orders">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.orders }}</span>
          <span class="stat-label">Заказов</span>
        </div>
        <div class="stat-trend up">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
          +8%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon users">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ stats.users }}</span>
          <span class="stat-label">Пользователей</span>
        </div>
        <div class="stat-trend up">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
          +15%
        </div>
      </div>

      <div class="stat-card">
        <div class="stat-icon revenue">
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <line x1="12" y1="1" x2="12" y2="23" />
            <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
          </svg>
        </div>
        <div class="stat-content">
          <span class="stat-value">{{ formatPrice(stats.revenue) }} ₽</span>
          <span class="stat-label">Доход</span>
        </div>
        <div class="stat-trend up">
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
          +23%
        </div>
      </div>
    </div>

    <!-- Графики и таблицы -->
    <div class="dashboard-grid">
      <!-- Последние заказы -->
      <div class="dashboard-card">
        <div class="card-header">
          <h3>Последние заказы</h3>
          <router-link to="/orders" class="card-link">
            Все заказы
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>
        <div class="card-body">
          <div class="orders-list">
            <div v-for="order in recentOrders" :key="order._id" class="order-item">
              <div class="order-info">
                <span class="order-id">#{{ order._id.slice(-6) }}</span>
                <span class="order-customer"
                  >Заказ от {{ new Date(order.createdAt).toLocaleDateString('ru-RU') }}</span
                >
              </div>
              <div class="order-details">
                <span class="order-amount">{{ formatPrice(order.totalAmount) }} ₽</span>
                <span :class="['order-status', order.status]">
                  {{ getStatusName(order.status) }}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Онлайн пользователи -->
      <div class="dashboard-card">
        <div class="card-header">
          <h3>Онлайн пользователи</h3>
          <router-link to="/users" class="card-link">
            Все пользователи
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>
        <div class="card-body">
          <div v-if="onlineUsers.length === 0" class="empty-online">
            <p>Нет пользователей онлайн</p>
          </div>
          <div v-else class="online-list">
            <div v-for="user in onlineUsers" :key="user._id" class="online-item">
              <div class="online-avatar">
                {{ user.firstName.charAt(0) }}{{ user.lastName.charAt(0) }}
              </div>
              <div class="online-info">
                <span class="online-name">{{ user.firstName }} {{ user.lastName }}</span>
                <span class="online-email">{{ user.email }}</span>
              </div>
              <div class="online-status">
                <span class="status-dot" />
                Онлайн
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Популярные товары -->
      <div class="dashboard-card">
        <div class="card-header">
          <h3>Популярные товары</h3>
          <router-link to="/products" class="card-link">
            Все товары
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
            >
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </router-link>
        </div>
        <div class="card-body">
          <div class="products-list">
            <div v-for="product in popularProducts" :key="product._id" class="product-item">
              <div class="product-image">
                <img v-if="product.image" :src="product.image" :alt="product.name" />
                <div v-else class="product-placeholder">
                  <svg
                    width="24"
                    height="24"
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
                <span class="product-name">{{ product.name }}</span>
                <span class="product-sales">{{ product.stock }} шт. в наличии</span>
              </div>
              <div class="product-price">{{ formatPrice(product.price) }} ₽</div>
            </div>
          </div>
        </div>
      </div>

      <!-- Быстрые действия -->
      <div class="dashboard-card quick-actions">
        <div class="card-header">
          <h3>Быстрые действия</h3>
        </div>
        <div class="card-body">
          <div class="actions-grid">
            <router-link to="/products" class="action-item">
              <div class="action-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <path d="M16 10a4 4 0 0 1-8 0" />
                </svg>
              </div>
              <span>Управление товарами</span>
            </router-link>

            <router-link to="/orders" class="action-item">
              <div class="action-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <circle cx="9" cy="21" r="1" />
                  <circle cx="20" cy="21" r="1" />
                  <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
                </svg>
              </div>
              <span>Управление заказами</span>
            </router-link>

            <router-link to="/categories" class="action-item">
              <div class="action-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <rect x="3" y="3" width="7" height="7" />
                  <rect x="14" y="3" width="7" height="7" />
                  <rect x="14" y="14" width="7" height="7" />
                  <rect x="3" y="14" width="7" height="7" />
                </svg>
              </div>
              <span>Управление категориями</span>
            </router-link>

            <router-link to="/users" class="action-item">
              <div class="action-icon">
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>
              <span>Управление пользователями</span>
            </router-link>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue';
import axios from 'axios';
import type { Order, Product } from '@start33/shared-types';

const stats = ref({
  products: 0,
  orders: 0,
  users: 0,
  revenue: 0,
});

const recentOrders = ref<Order[]>([]);
const popularProducts = ref<Product[]>([]);
const onlineUsers = ref<{ _id: string; firstName: string; lastName: string; email: string }[]>([]);
const loading = ref(true);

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

function formatPrice(price: number): string {
  return price.toLocaleString('ru-RU');
}

onMounted(async () => {
  try {
    const token = localStorage.getItem('token');
    const headers = { Authorization: `Bearer ${token}` };

    const [productsRes, ordersRes, usersRes, onlineRes] = await Promise.all([
      axios.get('/api/products', { params: { limit: 1 }, headers }),
      axios.get('/api/orders', { params: { limit: 4 }, headers }),
      axios.get('/api/users', { params: { limit: 1 }, headers }),
      axios.get('/api/users/online', { headers }),
    ]);

    stats.value.products = productsRes.data.total;
    stats.value.orders = ordersRes.data.total;
    stats.value.users = usersRes.data.total;
    stats.value.revenue = ordersRes.data.data.reduce(
      (sum: number, order: Order) => sum + order.totalAmount,
      0,
    );
    recentOrders.value = ordersRes.data.data;
    popularProducts.value = productsRes.data.data.slice(0, 4);
    onlineUsers.value = onlineRes.data;
  } catch {
    // Ошибка загрузки данных
  } finally {
    loading.value = false;
  }
});
</script>

<style lang="scss" scoped>
.dashboard {
  padding: var(--spacing-6);
}

.dashboard-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-8);

  @media (max-width: 768px) {
    flex-direction: column;
    gap: var(--spacing-4);
  }
}

.dashboard-title {
  font-size: var(--font-size-3xl);
  margin-bottom: var(--spacing-2);
}

.dashboard-subtitle {
  color: var(--color-text-secondary);
}

.header-actions {
  display: flex;
  gap: var(--spacing-3);
}

// Статистика
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: var(--spacing-6);
  margin-bottom: var(--spacing-8);
}

.stat-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  padding: var(--spacing-6);
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  transition: all var(--transition-base);

  &:hover {
    box-shadow: var(--shadow-md);
    transform: translateY(-2px);
  }
}

.stat-icon {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  &.products {
    background: rgba(230, 57, 70, 0.1);
    color: var(--color-primary);
  }

  &.orders {
    background: rgba(59, 130, 246, 0.1);
    color: var(--color-info);
  }

  &.users {
    background: rgba(16, 185, 129, 0.1);
    color: var(--color-success);
  }

  &.revenue {
    background: rgba(245, 158, 11, 0.1);
    color: var(--color-warning);
  }
}

.stat-content {
  flex: 1;
}

.stat-value {
  display: block;
  font-size: var(--font-size-2xl);
  font-weight: var(--font-weight-bold);
  color: var(--color-text);
  line-height: 1.2;
}

.stat-label {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.stat-trend {
  display: flex;
  align-items: center;
  gap: var(--spacing-1);
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);

  &.up {
    color: var(--color-success);
  }

  &.down {
    color: var(--color-danger);
  }
}

// Сетка дашборда
.dashboard-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--spacing-6);

  @media (min-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }
}

.dashboard-card {
  background: var(--color-surface);
  border-radius: var(--radius-xl);
  border: 1px solid var(--color-border);
  overflow: hidden;

  &.quick-actions {
    @media (min-width: 1024px) {
      grid-column: span 2;
    }
  }
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-5);
  border-bottom: 1px solid var(--color-border);

  h3 {
    font-size: var(--font-size-lg);
    margin: 0;
  }
}

.card-link {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  color: var(--color-primary);
  text-decoration: none;
  font-size: var(--font-size-sm);
  font-weight: var(--font-weight-medium);
  transition: color var(--transition-fast);

  &:hover {
    color: var(--color-primary-dark);
  }
}

.card-body {
  padding: var(--spacing-5);
}

// Заказы
.orders-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.order-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-3);
  border-radius: var(--radius-lg);
  transition: background var(--transition-fast);

  &:hover {
    background: var(--color-bg-secondary);
  }
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}

.order-id {
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}

.order-customer {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.order-details {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: var(--spacing-1);
}

.order-amount {
  font-weight: var(--font-weight-semibold);
  color: var(--color-text);
}

.order-status {
  font-size: var(--font-size-xs);
  padding: var(--spacing-1) var(--spacing-2);
  border-radius: var(--radius-full);
  font-weight: var(--font-weight-medium);

  &.pending {
    background: rgba(245, 158, 11, 0.1);
    color: var(--color-warning);
  }

  &.processing {
    background: rgba(59, 130, 246, 0.1);
    color: var(--color-info);
  }

  &.shipped {
    background: rgba(139, 92, 246, 0.1);
    color: #8b5cf6;
  }

  &.delivered {
    background: rgba(16, 185, 129, 0.1);
    color: var(--color-success);
  }
}

// Товары
.products-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-4);
}

.product-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-4);
  padding: var(--spacing-3);
  border-radius: var(--radius-lg);
  transition: background var(--transition-fast);

  &:hover {
    background: var(--color-bg-secondary);
  }
}

.product-image {
  width: 48px;
  height: 48px;
  border-radius: var(--radius-md);
  overflow: hidden;
  background: var(--color-bg-secondary);
  flex-shrink: 0;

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

.product-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}

.product-name {
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
}

.product-sales {
  font-size: var(--font-size-sm);
  color: var(--color-text-secondary);
}

.product-price {
  font-weight: var(--font-weight-semibold);
  color: var(--color-primary);
}

// Быстрые действия
.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: var(--spacing-4);
}

.action-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-4);
  border-radius: var(--radius-lg);
  border: 1px solid var(--color-border);
  text-decoration: none;
  color: var(--color-text);
  transition: all var(--transition-base);

  &:hover {
    background: var(--color-primary);
    color: white;
    border-color: var(--color-primary);
    transform: translateY(-2px);
    box-shadow: var(--shadow-md);

    .action-icon {
      background: rgba(255, 255, 255, 0.2);
      color: white;
    }
  }
}

.action-icon {
  width: 40px;
  height: 40px;
  border-radius: var(--radius-lg);
  background: var(--color-bg-secondary);
  color: var(--color-primary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all var(--transition-fast);
}

.action-item span {
  font-weight: var(--font-weight-medium);
}

// Онлайн пользователи
.empty-online {
  text-align: center;
  padding: var(--spacing-8);
  color: var(--color-text-secondary);
}

.online-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-3);
}

.online-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-3);
  padding: var(--spacing-3);
  border-radius: var(--radius-lg);
  transition: background var(--transition-fast);

  &:hover {
    background: var(--color-bg-secondary);
  }
}

.online-avatar {
  width: 40px;
  height: 40px;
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

.online-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-1);
}

.online-name {
  font-weight: var(--font-weight-medium);
  color: var(--color-text);
  font-size: var(--font-size-sm);
}

.online-email {
  font-size: var(--font-size-xs);
  color: var(--color-text-secondary);
}

.online-status {
  display: flex;
  align-items: center;
  gap: var(--spacing-2);
  font-size: var(--font-size-xs);
  color: var(--color-success);
}

.status-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: var(--color-success);
}
</style>
