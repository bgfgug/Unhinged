import apiClient from '@/shared/lib/apiClient';
import type { LabTest, TestCategory, TestFilters } from '../types/test.types';
import type { PaginatedResponse } from '@/shared/types';

export const testKeys = {
  all: ['tests'] as const,
  lists: () => [...testKeys.all, 'list'] as const,
  list: (filters: TestFilters) => [...testKeys.lists(), filters] as const,
  details: () => [...testKeys.all, 'detail'] as const,
  detail: (id: string) => [...testKeys.details(), id] as const,
  categories: () => ['test-categories'] as const,
};

export const testsApi = {
  getAll: (filters: TestFilters): Promise<PaginatedResponse<LabTest>> =>
    apiClient.get('/lab/tests', { params: filters }),

  getById: (id: string): Promise<LabTest> =>
    apiClient.get(`/lab/tests/${id}`),

  create: (data: Partial<LabTest>): Promise<LabTest> =>
    apiClient.post('/lab/tests', data),

  update: (id: string, data: Partial<LabTest>): Promise<LabTest> =>
    apiClient.patch(`/lab/tests/${id}`, data),

  delete: (id: string): Promise<void> =>
    apiClient.delete(`/lab/tests/${id}`),

  getCategories: (): Promise<TestCategory[]> =>
    apiClient.get('/lab/tests/categories'),

  createCategory: (data: Partial<TestCategory>): Promise<TestCategory> =>
    apiClient.post('/lab/tests/categories', data),

  updateCategory: (id: string, data: Partial<TestCategory>): Promise<TestCategory> =>
    apiClient.patch(`/lab/tests/categories/${id}`, data),

  deleteCategory: (id: string): Promise<void> =>
    apiClient.delete(`/lab/tests/categories/${id}`),
};
