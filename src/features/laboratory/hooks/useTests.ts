import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { testsApi, testKeys } from '../api/tests';
import type { LabTest, TestFilters } from '../types/test.types';
import { toast } from 'sonner';

export function useTests(filters: TestFilters) {
  return useQuery({
    queryKey: testKeys.list(filters),
    queryFn: () => testsApi.getAll(filters),
  });
}

export function useCategories() {
  return useQuery({
    queryKey: testKeys.categories(),
    queryFn: () => testsApi.getCategories(),
    staleTime: 5 * 60 * 1000,
  });
}

export function useCreateTest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (data: Partial<LabTest>) => testsApi.create(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.lists() });
      toast.success('Test created');
    },
  });
}

export function useUpdateTest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<LabTest> }) => testsApi.update(id, data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.lists() });
      toast.success('Test updated');
    },
  });
}

export function useDeleteTest() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => testsApi.delete(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: testKeys.lists() });
      toast.success('Test deleted');
    },
  });
}
