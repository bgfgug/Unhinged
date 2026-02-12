import { useQuery } from '@tanstack/react-query';
import { dashboardApi, dashboardKeys } from '../api/dashboard';

export function useDashboardStats() {
  return useQuery({
    queryKey: dashboardKeys.stats(),
    queryFn: () => dashboardApi.getStats(),
    refetchInterval: 60000,
  });
}

export function useSampleQueue() {
  return useQuery({
    queryKey: dashboardKeys.sampleQueue(),
    queryFn: () => dashboardApi.getSampleQueue(),
    refetchInterval: 30000,
  });
}

export function useProcessingQueue() {
  return useQuery({
    queryKey: dashboardKeys.processingQueue(),
    queryFn: () => dashboardApi.getProcessingQueue(),
    refetchInterval: 30000,
  });
}

export function useWorkloadData() {
  return useQuery({
    queryKey: dashboardKeys.workload(),
    queryFn: () => dashboardApi.getWorkload(),
  });
}
