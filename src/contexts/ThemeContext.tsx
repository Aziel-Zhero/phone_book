
'use client';
import { createContext, useContext, useState, useEffect } from 'react';

type Theme =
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
}

const themeDisplayNames: Record<Theme, string> = {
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

const ThemeContext = createContext<ThemeContextType>({
  theme: 'default',
  themeName: 'Padrão',
});

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [theme, setTheme] = useState<Theme>('default');

  useEffect(() => {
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
    if (month === 9 && day <= 5) currentTheme = 'primavera';
    if (month === 12 && day <= 5) currentTheme = 'verao';

    setTheme(currentTheme);
  }, []);
  
  const themeName = themeDisplayNames[theme];

  return (
    <ThemeContext.Provider value={{ theme, themeName }}>
      <div className={`theme-${theme}`}>{children}</div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
