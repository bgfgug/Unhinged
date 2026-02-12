import { create } from 'zustand';

interface SelectionState {
  selectedOrderId: string | null;
  selectedSampleId: string | null;
  selectedResultId: string | null;
  setSelectedOrderId: (id: string | null) => void;
  setSelectedSampleId: (id: string | null) => void;
  setSelectedResultId: (id: string | null) => void;
  clearAll: () => void;
}

export const useSelectionStore = create<SelectionState>((set) => ({
  selectedOrderId: null,
  selectedSampleId: null,
  selectedResultId: null,
  setSelectedOrderId: (id) => set({ selectedOrderId: id }),
  setSelectedSampleId: (id) => set({ selectedSampleId: id }),
  setSelectedResultId: (id) => set({ selectedResultId: id }),
  clearAll: () => set({ selectedOrderId: null, selectedSampleId: null, selectedResultId: null }),
}));
