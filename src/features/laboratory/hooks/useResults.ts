import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { resultsApi, resultKeys } from '../api/results';
import { useFiltersStore } from '../store/filtersStore';
import type { ResultFilters } from '../types/result.types';
import { toast } from 'sonner';

export function useResults(overrideFilters?: Partial<ResultFilters>) {
  const filters = useFiltersStore((s) => s.resultsFilters);
  const merged = { ...filters, ...overrideFilters };
  return useQuery({
    queryKey: resultKeys.list(merged),
    queryFn: () => resultsApi.getAll(merged),
  });
}

export function useResultsByOrder(orderId: string) {
  return useQuery({
    queryKey: resultKeys.detail(orderId),
    queryFn: () => resultsApi.getByOrderId(orderId),
    enabled: !!orderId,
  });
}

export function useSubmitResults() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ orderId, parameters }: { orderId: string; parameters: Record<string, string> }) =>
      resultsApi.submit(orderId, parameters),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: resultKeys.lists() });
      toast.success('Results submitted');
    },
  });
}

export function useSaveDraft() {
  return useMutation({
    mutationFn: ({ orderId, parameters }: { orderId: string; parameters: Record<string, string> }) =>
      resultsApi.saveDraft(orderId, parameters),
  });
}

export function useVerifyResult() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (resultId: string) => resultsApi.verify(resultId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: resultKeys.lists() });
      toast.success('Result verified');
    },
  });
}

export function useCriticalResults() {
  return useQuery({
    queryKey: resultKeys.critical(),
    queryFn: () => resultsApi.getCritical(),
    refetchInterval: 30000,
  });
}

export function useAcknowledgeCritical() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (resultId: string) => resultsApi.acknowledgeCritical(resultId),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: resultKeys.critical() });
      toast.success('Critical result acknowledged');
    },
  });
}
