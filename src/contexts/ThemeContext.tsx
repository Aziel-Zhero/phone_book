
'use client';
import { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type Theme =
  | 'anonovo'
  | 'carnaval'
  | 'pascoa'
  | 'independencia'
  | 'halloween'
  | 'natal'
  | 'outono'
  | 'inverno'
  | 'primavera'
  | 'verao'
  | 'default';

interface ThemeContextType {
  theme: Theme;
  themeName: string;
  applyTempTheme: (tempTheme: Theme) => void;
  resetTheme: () => void;
  getAutomaticTheme: () => Theme;
}

export const themeDisplayNames: Record<Theme, string> = {
  default: 'Padrão',
  anonovo: 'Ano Novo',
  carnaval: 'Carnaval',
  pascoa: 'Páscoa',
  independencia: 'Independência',
  halloween: 'Halloween',
  natal: 'Natal',
  outono: 'Outono',
  inverno: 'Inverno',
  primavera: 'Primavera',
  verao: 'Verão',
};

const getAutomaticThemeInternal = (): Theme => {
    const today = new Date();
    const month = today.getMonth() + 1;
    const day = today.getDate();

    let currentTheme: Theme = 'default';

    // Meses comemorativos (mês todo)
    if (month === 1) currentTheme = 'anonovo';
    else if (month === 2) currentTheme = 'carnaval';
    else if (month === 4) currentTheme = 'pascoa';
    else if (month === 9) currentTheme = 'independencia';
    else if (month === 10) currentTheme = 'halloween';
    else if (month === 12) currentTheme = 'natal';

    // Estações (só primeiros 5 dias do mês da estação)
    if (month === 3 && day <= 5) currentTheme = 'outono';
    if (month === 6 && day <= 5) currentTheme = 'inverno';
    // Em Setembro, primavera tem prioridade nos primeiros 5 dias
    if (month === 9 && day <= 5) currentTheme = 'primavera';
    // Em Dezembro, verão tem prioridade nos primeiros 5 dias
    if (month === 12 && day <= 5) currentTheme = 'verao';
    
    return currentTheme;
}

const ThemeContext = createContext<ThemeContextType>({
  theme: 'default',
  themeName: 'Padrão',
  applyTempTheme: () => {},
  resetTheme: () => {},
  getAutomaticTheme: getAutomaticThemeInternal,
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [automaticTheme, setAutomaticTheme] = useState<Theme>('default');
  const [tempTheme, setTempTheme] = useState<Theme | null>(null);

  // This should only run on the client
  useEffect(() => {
    setAutomaticTheme(getAutomaticThemeInternal());
  }, []);

  const applyTempTheme = (tempTheme: Theme) => {
    setTempTheme(tempTheme);
  };

  const resetTheme = useCallback(() => {
    setTempTheme(null);
  }, []);
  
  const activeTheme = tempTheme || automaticTheme;
  const themeName = themeDisplayNames[activeTheme];

  const value = { 
    theme: activeTheme, 
    themeName, 
    applyTempTheme, 
    resetTheme, 
    getAutomaticTheme: getAutomaticThemeInternal 
  };
  
  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
