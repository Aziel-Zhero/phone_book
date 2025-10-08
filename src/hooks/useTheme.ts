import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Theme = 'default' | 'natal' | 'halloween' | 'verao' | 'anonovo' | 'carnaval' | 'pascoa' | 'independencia' | 'outono' | 'inverno' | 'primavera' | 'novembroazul' | 'outubrorosa' | 'setembroamarelo' | 'agostodourado' | 'protanopia' | 'deuteranopia' | 'tritanopia';

export type AccessibilityTheme = {
  type: 'protanopia' | 'deuteranopia' | 'tritanopia' | 'custom' | 'none';
  colors: string[]; // Store hex colors
}

interface ThemeStore {
  theme: Theme;
  accessibilityTheme: AccessibilityTheme;
  setTheme: (theme: Theme) => void;
  setAccessibilityTheme: (theme: AccessibilityTheme) => void;
  clearAccessibilityTheme: () => void;
}

export const useTheme = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'default',
      accessibilityTheme: { type: 'none', colors: [] },
      setTheme: (theme) => set({ 
        theme,
        // Do not reset accessibility theme here, so it can persist across seasonal theme changes
      }),
      setAccessibilityTheme: (accessibilityTheme) => set({ accessibilityTheme }),
      clearAccessibilityTheme: () => set((state) => ({ 
        ...state,
        accessibilityTheme: { type: 'none', colors: [] } 
      })),
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

    