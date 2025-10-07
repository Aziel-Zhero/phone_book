import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export type Theme = 'default' | 'natal' | 'halloween' | 'verao' | 'anonovo' | 'carnaval' | 'pascoa' | 'independencia' | 'outono' | 'inverno' | 'primavera' | 'novembroazul' | 'outubrorosa' | 'protanopia' | 'deuteranopia' | 'tritanopia';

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
        accessibilityTheme: { type: 'none', colors: [] } // Reset accessibility when a seasonal theme is set
      }),
      setAccessibilityTheme: (accessibilityTheme) => set({ accessibilityTheme }),
      clearAccessibilityTheme: () => set({ accessibilityTheme: { type: 'none', colors: [] } }),
    }),
    {
      name: 'theme-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)

    