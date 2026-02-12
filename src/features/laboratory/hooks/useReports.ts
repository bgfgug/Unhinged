import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { reportsApi, reportKeys } from '../api/reports';
import { useFiltersStore } from '../store/filtersStore';
import type { ReportFilters } from '../types/report.types';
import { toast } from 'sonner';

export function useReports(overrideFilters?: Partial<ReportFilters>) {
  const filters = useFiltersStore((s) => s.reportsFilters);
  const merged = { ...filters, ...overrideFilters };
  return useQuery({
    queryKey: reportKeys.list(merged),
    queryFn: () => reportsApi.getAll(merged),
  });
}

export function useVerifyReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => reportsApi.verify(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: reportKeys.lists() });
      toast.success('Report verified');
    },
  });
}

export function useReleaseReport() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => reportsApi.release(id),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: reportKeys.lists() });
      toast.success('Report released');
    },
  });
}
