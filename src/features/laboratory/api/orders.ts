import apiClient from '@/shared/lib/apiClient';
import type { Order, OrderFilters, CreateOrderPayload } from '../types/order.types';
import type { PaginatedResponse } from '@/shared/types';

export const orderKeys = {
  all: ['orders'] as const,
  lists: () => [...orderKeys.all, 'list'] as const,
  list: (filters: OrderFilters) => [...orderKeys.lists(), filters] as const,
  details: () => [...orderKeys.all, 'detail'] as const,
  detail: (id: string) => [...orderKeys.details(), id] as const,
};

export const ordersApi = {
  getAll: (filters: OrderFilters): Promise<PaginatedResponse<Order>> =>
    apiClient.get('/lab/orders', { params: filters }),

  getById: (id: string): Promise<Order> =>
    apiClient.get(`/lab/orders/${id}`),

  create: (payload: CreateOrderPayload): Promise<Order> =>
    apiClient.post('/lab/orders', payload),

  cancel: (id: string): Promise<Order> =>
    apiClient.patch(`/lab/orders/${id}/cancel`),
};
