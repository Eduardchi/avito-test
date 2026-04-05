import { create } from 'zustand';
import { persist } from 'zustand/middleware';

type Mode = 'light' | 'dark';

interface ColorModeStore {
  mode: Mode;
  toggleColorMode: () => void;
}

export const useColorModeStore = create<ColorModeStore>()(
  persist(
    (set) => ({
      mode: 'light',
      toggleColorMode: () =>
        set((state) => ({ mode: state.mode === 'light' ? 'dark' : 'light' })),
    }),
    { name: 'color-mode' }
  )
);