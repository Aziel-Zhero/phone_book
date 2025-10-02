
'use client';

import { useEffect } from 'react';
import { ThemeProvider, useTheme, themeDisplayNames } from './ThemeContext';

function ThemeEffect() {
  const { theme } = useTheme();

  useEffect(() => {
    const body = document.body;
    // Remove all theme classes before adding the new one
    Object.keys(themeDisplayNames).forEach(themeKey => {
      body.classList.remove(`theme-${themeKey}`);
    });
    // Add the active theme class
    body.classList.add(`theme-${theme}`);
  }, [theme]);

  return null; // This component doesn't render anything
}

export function ClientThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <ThemeEffect />
      {children}
    </ThemeProvider>
  );
}
