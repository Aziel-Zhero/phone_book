import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Theme = 'default' | 'natal' | 'halloween' | 'verao' | 'anonovo' | 'carnaval' | 'pascoa' | 'independencia' | 'outono' | 'inverno' | 'primavera' | 'novembroazul'

interface ThemeStore {
  theme: Theme
  setTheme: (theme: Theme) => void
}

export const useTheme = create<ThemeStore>()(
  persist(
    (set) => ({
      theme: 'default',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'theme-storage',
    }
  )
)
