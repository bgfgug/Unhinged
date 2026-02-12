import { create } from 'zustand';
import type { OrderFilters } from '../types/order.types';
import type { SampleFilters } from '../types/sample.types';
import type { ResultFilters } from '../types/result.types';
import type { ReportFilters } from '../types/report.types';

interface FiltersState {
  ordersFilters: OrderFilters;
  samplesFilters: SampleFilters;
  resultsFilters: ResultFilters;
  reportsFilters: ReportFilters;
  setOrdersFilters: (filters: Partial<OrderFilters>) => void;
  setSamplesFilters: (filters: Partial<SampleFilters>) => void;
  setResultsFilters: (filters: Partial<ResultFilters>) => void;
  setReportsFilters: (filters: Partial<ReportFilters>) => void;
  resetAll: () => void;
}

const defaultOrdersFilters: OrderFilters = { page: 1, pageSize: 20 };
const defaultSamplesFilters: SampleFilters = { page: 1, pageSize: 20 };
const defaultResultsFilters: ResultFilters = { page: 1, pageSize: 20 };
const defaultReportsFilters: ReportFilters = { page: 1, pageSize: 20 };

export const useFiltersStore = create<FiltersState>((set) => ({
  ordersFilters: defaultOrdersFilters,
  samplesFilters: defaultSamplesFilters,
  resultsFilters: defaultResultsFilters,
  reportsFilters: defaultReportsFilters,
  setOrdersFilters: (filters) =>
    set((s) => ({ ordersFilters: { ...s.ordersFilters, ...filters } })),
  setSamplesFilters: (filters) =>
    set((s) => ({ samplesFilters: { ...s.samplesFilters, ...filters } })),
  setResultsFilters: (filters) =>
    set((s) => ({ resultsFilters: { ...s.resultsFilters, ...filters } })),
  setReportsFilters: (filters) =>
    set((s) => ({ reportsFilters: { ...s.reportsFilters, ...filters } })),
  resetAll: () =>
    set({
      ordersFilters: defaultOrdersFilters,
      samplesFilters: defaultSamplesFilters,
      resultsFilters: defaultResultsFilters,
      reportsFilters: defaultReportsFilters,
    }),
}));
