'use client'

import { useTheme, type Theme } from '@/hooks/useTheme'
import { themeDisplayNames, type ThemeInfo } from '@/lib/theme-manager'
import { cn } from '@/lib/utils'
import { Card, CardContent } from '@/components/ui/card'
import { Calendar } from 'lucide-react'

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme()

  const groupedThemes = (Object.entries(themeDisplayNames) as [Theme, ThemeInfo][]).reduce(
    (acc, [themeKey, themeInfo]) => {
      const { category } = themeInfo
      if (!acc[category]) {
        acc[category] = []
      }
      acc[category].push({ key: themeKey, ...themeInfo })
      return acc
    },
    {} as Record<ThemeInfo['category'], (ThemeInfo & { key: Theme })[]>
  )

  const categoryOrder: ThemeInfo['category'][] = ['Padrão', 'Campanhas', 'Datas Comemorativas', 'Estações do Ano'];

  return (
    <div className="space-y-8">
      {categoryOrder.map((category) => (
        groupedThemes[category] && (
          <div key={category}>
            <h3 className="text-lg font-semibold mb-4 text-primary">{category}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {groupedThemes[category]?.map((t) => {
                const Icon = t.icon
                const isActive = theme === t.key
                return (
                  <Card
                    key={t.key}
                    onClick={() => setTheme(t.key)}
                    className={cn(
                      'cursor-pointer transition-all duration-200 hover:shadow-lg',
                      'bg-card/80 backdrop-blur-sm border-2',
                      isActive
                        ? 'border-primary/80 ring-2 ring-primary/50 shadow-lg'
                        : 'border-border hover:border-primary/50'
                    )}
                  >
                    <CardContent className="p-4 flex flex-col items-center justify-center gap-3">
                      <Icon className="h-8 w-8 text-primary" />
                      <div className="text-center">
                        <p className="font-semibold text-card-foreground">{t.name}</p>
                        <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground mt-1">
                          <Calendar className="h-3 w-3" />
                          <span>{t.period}</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </div>
        )
      ))}
    </div>
  )
}
