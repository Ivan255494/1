import { defineStore } from 'pinia';
import axios from 'axios';
import type { Order, PaginatedResponse, UpdateOrderStatusDto } from '@start33/shared-types';

interface OrdersState {
  orders: Order[];
  total: number;
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
}

export const useOrdersStore = defineStore('orders', {
  state: (): OrdersState => ({
    orders: [],
    total: 0,
    page: 1,
    totalPages: 0,
    loading: false,
    error: null,
  }),

  actions: {
    async fetchOrders(page = 1, limit = 10) {
      this.loading = true;
      this.error = null;
      try {
        const token = localStorage.getItem('token');
        console.log('[OrdersStore] Fetching orders...', { page, limit, hasToken: !!token });
        const { data } = await axios.get<PaginatedResponse<Order>>('/api/orders', {
          params: { page, limit },
          headers: { Authorization: `Bearer ${token}` },
        });
        console.log('[OrdersStore] Orders fetched successfully:', data);
        this.orders = data.data;
        this.total = data.total;
        this.page = data.page;
        this.totalPages = data.totalPages;
      } catch (error) {
        console.error('[OrdersStore] Error fetching orders:', error);
        if (axios.isAxiosError(error)) {
          console.error('[OrdersStore] Response:', error.response?.data);
          console.error('[OrdersStore] Status:', error.response?.status);
        }
        this.error = error instanceof Error ? error.message : 'Ошибка загрузки заказов';
      } finally {
        this.loading = false;
      }
    },

    async updateOrderStatus(id: string, dto: UpdateOrderStatusDto) {
      const token = localStorage.getItem('token');
      const { data } = await axios.put(`/api/orders/${id}/status`, dto, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const index = this.orders.findIndex((o) => o._id === id);
      if (index !== -1) this.orders[index] = data;
      return data;
    },
  },
});
