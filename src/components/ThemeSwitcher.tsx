'use client'

import { useTheme } from '@/hooks/useTheme'

const themes = [
  'default', 'natal', 'halloween', 'verao', 'anonovo', 
  'carnaval', 'pascoa', 'independencia', 'outono', 'inverno', 'primavera'
] as const

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <select 
      value={theme} 
      onChange={(e) => setTheme(e.target.value as typeof themes[number])}
      className="px-3 py-2 border rounded-md bg-background text-foreground"
    >
      {themes.map((t) => (
        <option key={t} value={t}>
          {t.charAt(0).toUpperCase() + t.slice(1)}
        </option>
      ))}
    </select>
  )
}
