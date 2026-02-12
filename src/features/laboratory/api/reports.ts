import apiClient from '@/shared/lib/apiClient';
import type { Report, ReportFilters } from '../types/report.types';
import type { PaginatedResponse } from '@/shared/types';

export const reportKeys = {
  all: ['reports'] as const,
  lists: () => [...reportKeys.all, 'list'] as const,
  list: (filters: ReportFilters) => [...reportKeys.lists(), filters] as const,
  details: () => [...reportKeys.all, 'detail'] as const,
  detail: (id: string) => [...reportKeys.details(), id] as const,
};

export const reportsApi = {
  getAll: (filters: ReportFilters): Promise<PaginatedResponse<Report>> =>
    apiClient.get('/lab/reports', { params: filters }),

  getById: (id: string): Promise<Report> =>
    apiClient.get(`/lab/reports/${id}`),

  verify: (id: string): Promise<Report> =>
    apiClient.patch(`/lab/reports/${id}/verify`),

  release: (id: string): Promise<Report> =>
    apiClient.patch(`/lab/reports/${id}/release`),

  downloadPdf: (id: string): Promise<Blob> =>
    apiClient.get(`/lab/reports/${id}/pdf`, { responseType: 'blob' }),
};
