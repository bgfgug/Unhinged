import apiClient from '@/shared/lib/apiClient';
import type { Sample, SampleFilters } from '../types/sample.types';
import type { PaginatedResponse } from '@/shared/types';

export const sampleKeys = {
  all: ['samples'] as const,
  lists: () => [...sampleKeys.all, 'list'] as const,
  list: (filters: SampleFilters) => [...sampleKeys.lists(), filters] as const,
  details: () => [...sampleKeys.all, 'detail'] as const,
  detail: (id: string) => [...sampleKeys.details(), id] as const,
  byBarcode: (barcode: string) => [...sampleKeys.all, 'barcode', barcode] as const,
};

export const samplesApi = {
  getAll: (filters: SampleFilters): Promise<PaginatedResponse<Sample>> =>
    apiClient.get('/lab/samples', { params: filters }),

  getById: (id: string): Promise<Sample> =>
    apiClient.get(`/lab/samples/${id}`),

  getByBarcode: (barcode: string): Promise<Sample> =>
    apiClient.get(`/lab/samples/by-barcode/${barcode}`),

  collect: (id: string): Promise<Sample> =>
    apiClient.patch(`/lab/samples/${id}/collect`),

  receive: (id: string): Promise<Sample> =>
    apiClient.patch(`/lab/samples/${id}/receive`),

  process: (id: string): Promise<Sample> =>
    apiClient.patch(`/lab/samples/${id}/process`),

  reject: (id: string, reason: string): Promise<Sample> =>
    apiClient.patch(`/lab/samples/${id}/reject`, { reason }),

  updateStatus: (id: string, status: string): Promise<Sample> =>
    apiClient.patch(`/lab/samples/${id}/status`, { status }),

  generateBarcode: (orderId: string): Promise<{ barcode: string; imageData: string }> =>
    apiClient.post('/lab/samples/generate-barcode', { orderId }),
};
