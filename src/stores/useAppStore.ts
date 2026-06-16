import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Language } from '@/types';

type Theme = 'light' | 'dark';

interface AppState {
  language: Language;
  isOnline: boolean;
  theme: Theme;
  setLanguage: (lang: Language) => void;
  toggleTheme: () => void;
  setOnlineStatus: (status: boolean) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      language: 'fr',
      isOnline: typeof navigator !== 'undefined' ? navigator.onLine : true,
      theme: 'light',
      setLanguage: (lang) => set(() => {
        if (typeof window !== 'undefined') {
          try {
            localStorage.setItem('mcn-language', lang);
          } catch {
            // ignore storage issues
          }
        }
        return { language: lang };
      }),
      toggleTheme: () => set((s) => ({ theme: s.theme === 'light' ? 'dark' : 'light' })),
      setOnlineStatus: (status) => set({ isOnline: status }),
    }),
    {
      name: 'mcn-app',
      partialize: (state) => ({ language: state.language, theme: state.theme }),
    },
  ),
);
