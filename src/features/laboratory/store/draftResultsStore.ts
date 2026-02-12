import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { DraftResult } from '../types/result.types';

interface DraftResultsState {
  drafts: Record<string, DraftResult>;
  setDraft: (orderId: string, testId: string, parameters: Record<string, string>) => void;
  getDraft: (orderId: string) => DraftResult | undefined;
  removeDraft: (orderId: string) => void;
  clearAll: () => void;
  markClean: (orderId: string) => void;
}

export const useDraftResultsStore = create<DraftResultsState>()(
  persist(
    (set, get) => ({
      drafts: {},
      setDraft: (orderId, testId, parameters) =>
        set((s) => ({
          drafts: {
            ...s.drafts,
            [orderId]: {
              orderId,
              testId,
              parameters,
              lastSaved: new Date().toISOString(),
              isDirty: true,
            },
          },
        })),
      getDraft: (orderId) => get().drafts[orderId],
      removeDraft: (orderId) =>
        set((s) => {
          const { [orderId]: _, ...rest } = s.drafts;
          return { drafts: rest };
        }),
      clearAll: () => set({ drafts: {} }),
      markClean: (orderId) =>
        set((s) => {
          const draft = s.drafts[orderId];
          if (!draft) return s;
          return {
            drafts: { ...s.drafts, [orderId]: { ...draft, isDirty: false } },
          };
        }),
    }),
    {
      name: 'lis-draft-results',
      storage: createJSONStorage(() => sessionStorage),
    }
  )
);
