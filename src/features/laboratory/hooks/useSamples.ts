import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { samplesApi, sampleKeys } from '../api/samples';
import { useFiltersStore } from '../store/filtersStore';
import type { SampleFilters } from '../types/sample.types';
import { toast } from 'sonner';

export function useSamples(overrideFilters?: Partial<SampleFilters>) {
  const filters = useFiltersStore((s) => s.samplesFilters);
  const merged = { ...filters, ...overrideFilters };
  return useQuery({
    queryKey: sampleKeys.list(merged),
    queryFn: () => samplesApi.getAll(merged),
  });
}

export function useSampleByBarcode(barcode: string) {
  return useQuery({
    queryKey: sampleKeys.byBarcode(barcode),
    queryFn: () => samplesApi.getByBarcode(barcode),
    enabled: !!barcode,
  });
}

export function useUpdateSampleStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, action }: { id: string; action: 'collect' | 'receive' | 'process' | 'reject'; reason?: string }) => {
      switch (action) {
        case 'collect': return samplesApi.collect(id);
        case 'receive': return samplesApi.receive(id);
        case 'process': return samplesApi.process(id);
        case 'reject': return samplesApi.reject(id, 'Sample quality issue');
        default: return samplesApi.updateStatus(id, action);
      }
    },
    onMutate: async ({ id, action }) => {
      await qc.cancelQueries({ queryKey: sampleKeys.lists() });
      const statusMap: Record<string, string> = { collect: 'COLLECTED', receive: 'RECEIVED', process: 'IN_PROCESS', reject: 'REJECTED' };
      // Optimistic update on all cached lists
      qc.setQueriesData({ queryKey: sampleKeys.lists() }, (old: unknown) => {
        if (!old || typeof old !== 'object') return old;
        const data = old as { data: Array<{ id: string; status: string }> };
        return {
          ...data,
          data: data.data?.map((s) => (s.id === id ? { ...s, status: statusMap[action] || action } : s)),
        };
      });
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: sampleKeys.lists() });
      toast.success('Sample status updated');
    },
    onError: () => {
      qc.invalidateQueries({ queryKey: sampleKeys.lists() });
    },
  });
}

export function useGenerateBarcode() {
  return useMutation({
    mutationFn: (orderId: string) => samplesApi.generateBarcode(orderId),
    onSuccess: () => toast.success('Barcode generated'),
  });
}
