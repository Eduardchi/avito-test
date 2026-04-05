import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface DraftsStore {
  drafts: Record<string, unknown>;
  setDraft: (id: number, value: unknown) => void;
  clearDraft: (id: number) => void;
}

export const useDraftsStore = create<DraftsStore>()(
  persist(
    (set) => ({
      drafts: {},
      setDraft: (id, value) =>
        set((state) => ({ drafts: { ...state.drafts, [id]: value } })),
      clearDraft: (id) =>
        set((state) => {
          const next = { ...state.drafts };
          delete next[id];
          return { drafts: next };
        }),
    }),
    { name: 'ad-drafts' }
  )
);