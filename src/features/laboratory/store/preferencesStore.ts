import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

interface PreferencesState {
  tablePageSize: number;
  sidebarCollapsed: boolean;
  setTablePageSize: (size: number) => void;
  toggleSidebar: () => void;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

export const usePreferencesStore = create<PreferencesState>()(
  persist(
    (set) => ({
      tablePageSize: 20,
      sidebarCollapsed: false,
      setTablePageSize: (size) => set({ tablePageSize: size }),
      toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
      setSidebarCollapsed: (collapsed) => set({ sidebarCollapsed: collapsed }),
    }),
    {
      name: 'lis-preferences',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
