'use client'

import { useTheme } from '@/hooks/useTheme'
import { useEffect } from 'react'

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme } = useTheme()

  useEffect(() => {
    const root = document.documentElement
    
    // Remove todas as classes de tema
    root.classList.remove(
      'theme-default', 'theme-natal', 'theme-halloween', 'theme-verao',
      'theme-anonovo', 'theme-carnaval', 'theme-pascoa', 'theme-independencia',
      'theme-outono', 'theme-inverno', 'theme-primavera'
    )
    
    // Adiciona a classe do tema atual
    if (theme !== 'default') {
      root.classList.add(`theme-${theme}`)
    }
  }, [theme])

  return <>{children}</>
}
