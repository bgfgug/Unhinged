import apiClient from '@/shared/lib/apiClient';
import type { DashboardStats, QueueItem, WorkloadDataPoint } from '../types/dashboard.types';

export const dashboardKeys = {
  all: ['dashboard'] as const,
  stats: () => [...dashboardKeys.all, 'stats'] as const,
  sampleQueue: () => [...dashboardKeys.all, 'sample-queue'] as const,
  processingQueue: () => [...dashboardKeys.all, 'processing-queue'] as const,
  workload: () => [...dashboardKeys.all, 'workload'] as const,
};

export const dashboardApi = {
  getStats: (): Promise<DashboardStats> =>
    apiClient.get('/lab/dashboard/stats'),

  getSampleQueue: (): Promise<QueueItem[]> =>
    apiClient.get('/lab/dashboard/sample-queue'),

  getProcessingQueue: (): Promise<QueueItem[]> =>
    apiClient.get('/lab/dashboard/processing-queue'),

  getWorkload: (days?: number): Promise<WorkloadDataPoint[]> =>
    apiClient.get('/lab/dashboard/workload', { params: { days: days || 7 } }),
};
