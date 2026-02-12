import apiClient from '@/shared/lib/apiClient';
import type { Result, ResultFilters, CriticalResult } from '../types/result.types';
import type { PaginatedResponse } from '@/shared/types';

export const resultKeys = {
  all: ['results'] as const,
  lists: () => [...resultKeys.all, 'list'] as const,
  list: (filters: ResultFilters) => [...resultKeys.lists(), filters] as const,
  details: () => [...resultKeys.all, 'detail'] as const,
  detail: (orderId: string) => [...resultKeys.details(), orderId] as const,
  critical: () => [...resultKeys.all, 'critical'] as const,
  importHistory: (orderId: string) => [...resultKeys.all, 'import-history', orderId] as const,
};

export const resultsApi = {
  getAll: (filters: ResultFilters): Promise<PaginatedResponse<Result>> =>
    apiClient.get('/lab/results', { params: filters }),

  getByOrderId: (orderId: string): Promise<Result[]> =>
    apiClient.get(`/lab/results/${orderId}`),

  submit: (orderId: string, parameters: Record<string, string>): Promise<Result> =>
    apiClient.post('/lab/results', { orderId, parameters }),

  saveDraft: (orderId: string, parameters: Record<string, string>): Promise<void> =>
    apiClient.patch('/lab/results/draft', { orderId, parameters }),

  verify: (resultId: string): Promise<Result> =>
    apiClient.patch(`/lab/results/${resultId}/verify`),

  getCritical: (): Promise<CriticalResult[]> =>
    apiClient.get('/lab/results/critical'),

  acknowledgeCritical: (resultId: string): Promise<void> =>
    apiClient.patch(`/lab/results/${resultId}/acknowledge`),

  getImportHistory: (orderId: string): Promise<unknown[]> =>
    apiClient.get(`/lab/results/import-history/${orderId}`),

  importResults: (file: File): Promise<void> => {
    const formData = new FormData();
    formData.append('file', file);
    return apiClient.post('/lab/results/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
};
