'use client'

import { useTheme } from '@/hooks/useTheme'
import { getAutomaticTheme } from '@/lib/theme-manager'
import { useEffect, useState } from 'react'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme()
  const [isInitialLoad, setIsInitialLoad] = useState(true)

  useEffect(() => {
    // On initial load, check if a theme is already persisted.
    // If not, apply the automatic theme.
    // The `isInitialLoad` state prevents this from running on subsequent theme changes.
    const storedState = localStorage.getItem('theme-storage');
    const hasPersistedState = storedState && JSON.parse(storedState).state.theme !== 'default';

    if (isInitialLoad && !hasPersistedState) {
      const autoTheme = getAutomaticTheme()
      if (autoTheme !== theme) {
        setTheme(autoTheme)
      }
      setIsInitialLoad(false)
    }
  }, [isInitialLoad, setTheme, theme])
  
  useEffect(() => {
    const root = document.documentElement
    
    // Remove all theme classes
    root.classList.remove(
      'theme-default', 'theme-natal', 'theme-halloween', 'theme-verao',
      'theme-anonovo', 'theme-carnaval', 'theme-pascoa', 'theme-independencia',
      'theme-outono', 'theme-inverno', 'theme-primavera', 'theme-novembroazul'
    )
    
    // Add the current theme class
    if (theme && theme !== 'default') {
      root.classList.add(`theme-${theme}`)
    } else {
      root.classList.add('theme-default')
    }
  }, [theme])

  return <>{children}</>
}
