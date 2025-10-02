'use client'

import { useTheme, type Theme } from '@/hooks/useTheme'
import { themeDisplayNames } from '@/lib/theme-manager'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
      {(Object.keys(themeDisplayNames) as Theme[]).map((t) => (
        <Button
          key={t}
          variant={theme === t ? 'default' : 'outline'}
          onClick={() => setTheme(t)}
          className={cn(
            'w-full justify-center transition-all duration-200',
             theme === t && 'ring-2 ring-ring ring-offset-2 ring-offset-background'
          )}
        >
          {themeDisplayNames[t]}
        </Button>
      ))}
    </div>
  )
}
