'use client'

import { useTheme } from '@/hooks/useTheme'
import { getAutomaticTheme, getLuminance, hexToHsl } from '@/lib/theme-manager'
import { useEffect, useState } from 'react'

const ACCESSIBLE_THEME_STORAGE_KEY = 'accessible-theme-colors';

function applyCustomTheme(colors: string[]) {
  const root = document.documentElement;
  const primaryColor = colors[0] ? hexToHsl(colors[0]) : [0, 0, 100];
  const accentColor = colors[1] ? hexToHsl(colors[1]) : [0, 0, 100];
  const secondaryColor = colors[2] ? hexToHsl(colors[2]) : [0, 0, 100];

  const primaryLuminance = getLuminance(colors[0] || '#ffffff');
  const primaryForeground = primaryLuminance > 0.4 ? '151 100% 10%' : '151 25% 95%'; // black or white

  root.style.setProperty('--primary', `${primaryColor[0]} ${primaryColor[1]}% ${primaryColor[2]}%`);
  root.style.setProperty('--primary-foreground', primaryForeground);
  
  root.style.setProperty('--accent', `${accentColor[0]} ${accentColor[1]}% ${accentColor[2]}%`);
  const accentLuminance = getLuminance(colors[1] || '#ffffff');
  root.style.setProperty('--accent-foreground', accentLuminance > 0.4 ? '151 100% 10%' : '151 25% 95%');

  root.style.setProperty('--secondary', `${secondaryColor[0]} ${secondaryColor[1]}% ${secondaryColor[2]}%`);
  const secondaryLuminance = getLuminance(colors[2] || '#ffffff');
  root.style.setProperty('--secondary-foreground', secondaryLuminance > 0.4 ? '151 100% 10%' : '151 25% 95%');

  // Generate high-contrast background and foreground
  const bgLuminance = Math.min(primaryColor[2], accentColor[2], secondaryColor[2]);
  const isDarkBg = bgLuminance < 40;

  if (isDarkBg) {
    root.style.setProperty('--background', `220 15% 10%`);
    root.style.setProperty('--foreground', `220 15% 95%`);
    root.style.setProperty('--card', `220 15% 15%`);
    root.style.setProperty('--card-foreground', `220 15% 95%`);
    root.style.setProperty('--border', `220 15% 25%`);
    root.style.setProperty('--input', `220 15% 25%`);
    root.style.setProperty('--muted', `220 15% 20%`);
    root.style.setProperty('--muted-foreground', `220 15% 70%`);

  } else {
     root.style.setProperty('--background', `0 0% 98%`);
     root.style.setProperty('--foreground', `0 0% 10%`);
     root.style.setProperty('--card', `0 0% 100%`);
     root.style.setProperty('--card-foreground', `0 0% 10%`);
     root.style.setProperty('--border', `0 0% 90%`);
     root.style.setProperty('--input', `0 0% 90%`);
     root.style.setProperty('--muted', `0 0% 95%`);
     root.style.setProperty('--muted-foreground', `0 0% 40%`);
  }
}

function clearCustomTheme() {
    const root = document.documentElement;
    // List of all custom properties set by applyCustomTheme
    const customProperties = [
        '--primary', '--primary-foreground',
        '--accent', '--accent-foreground',
        '--secondary', '--secondary-foreground',
        '--background', '--foreground',
        '--card', '--card-foreground',
        '--border', '--input', '--muted', '--muted-foreground'
    ];
    // Reset them to allow CSS classes to take over
    customProperties.forEach(prop => root.style.removeProperty(prop));
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme, accessibilityTheme } = useTheme();
  const [isInitialLoad, setIsInitialLoad] = useState(true);

  useEffect(() => {
     if (accessibilityTheme && accessibilityTheme.colors.length > 0) {
      document.documentElement.classList.remove(
        'theme-default', 'theme-natal', 'theme-halloween', 'theme-verao',
        'theme-anonovo', 'theme-carnaval', 'theme-pascoa', 'theme-independencia',
        'theme-outono', 'theme-inverno', 'theme-primavera', 'theme-novembroazul',
        'theme-protanopia', 'theme-deuteranopia', 'theme-tritanopia', 'theme-outubrorosa'
      );
      document.documentElement.classList.add('theme-custom-accessible');
      applyCustomTheme(accessibilityTheme.colors);
    } else {
      clearCustomTheme();
      const root = document.documentElement;
      
      const themeToRemove = Array.from(root.classList).find(c => c.startsWith('theme-'));
      if(themeToRemove) {
        root.classList.remove(themeToRemove);
      }

      const newThemeClass = `theme-${theme}`;
      root.classList.add(newThemeClass);

      // On initial load, check if a theme is already persisted.
      // If not, apply the automatic theme.
      const storedThemeState = localStorage.getItem('theme-storage');
      const hasPersistedState = storedThemeState && JSON.parse(storedThemeState).state.theme !== 'default';

      if (isInitialLoad && !hasPersistedState) {
        const autoTheme = getAutomaticTheme();
        if (autoTheme !== theme) {
          setTheme(autoTheme);
        }
      }
    }
     setIsInitialLoad(false);
  }, [theme, accessibilityTheme, isInitialLoad, setTheme]);
  
  return <>{children}</>
}

    