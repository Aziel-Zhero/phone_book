
'use client';

import { useEffect } from 'react';
import { ThemeProvider, useTheme } from './ThemeContext';

function ThemeEffect() {
  const { theme } = useTheme();

  useEffect(() => {
    document.body.classList.forEach(cls => {
      if (cls.startsWith('theme-')) {
        document.body.classList.remove(cls);
      }
    });
    document.body.classList.add(`theme-${theme}`);
  }, [theme]);

  return null;
}

export function ClientThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ThemeEffect />
      {children}
    </ThemeProvider>
  );
}
