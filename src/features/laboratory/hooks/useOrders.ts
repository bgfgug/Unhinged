import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { ordersApi, orderKeys } from '../api/orders';
import { useFiltersStore } from '../store/filtersStore';
import type { CreateOrderPayload, OrderFilters } from '../types/order.types';
import { toast } from 'sonner';

export function useOrders(overrideFilters?: Partial<OrderFilters>) {
  const filters = useFiltersStore((s) => s.ordersFilters);
  const merged = { ...filters, ...overrideFilters };
  return useQuery({
    queryKey: orderKeys.list(merged),
    queryFn: () => ordersApi.getAll(merged),
  });
}

export function useOrder(id: string) {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => ordersApi.getById(id),
    enabled: !!id,
  });
}

export function useCreateOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (payload: CreateOrderPayload) => ordersApi.create(payload),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.lists() });
      toast.success('Order created successfully');
    },
  });
}

export function useCancelOrder() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => ordersApi.cancel(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: orderKeys.lists() });
      toast.success('Order cancelled');
    },
  });
}
