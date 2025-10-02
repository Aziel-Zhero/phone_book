
"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";

export type Theme =
  | "anonovo"
  | "carnaval"
  | "pascoa"
  | "independencia"
  | "halloween"
  | "natal"
  | "outono"
  | "inverno"
  | "primavera"
  | "verao"
  | "default";

interface ThemeContextType {
  theme: Theme;
  themeName: string;
  applyTempTheme: (tempTheme: Theme) => void;
  resetTheme: () => void;
}

export const themeDisplayNames: Record<Theme, string> = {
  default: "Padrão",
  anonovo: "Ano Novo",
  carnaval: "Carnaval",
  pascoa: "Páscoa",
  independencia: "Independência",
  halloween: "Halloween",
  natal: "Natal",
  outono: "Outono",
  inverno: "Inverno",
  primavera: "Primavera",
  verao: "Verão",
};

const getAutomaticTheme = (): Theme => {
  const today = new Date();
  const month = today.getMonth() + 1;
  const day = today.getDate();

  // Regra especial: Estações têm prioridade nos primeiros 5 dias
  // de certos meses, exceto em datas comemorativas de mês inteiro.
  if (day <= 5) {
    if (month === 3) return "outono";
    if (month === 6) return "inverno";
    if (month === 9) return "primavera";
    if (month === 12) return "verao";
  }
  
  // Datas comemorativas (mês inteiro)
  switch (month) {
    case 1: return "anonovo";
    case 2: return "carnaval";
    case 4: return "pascoa";
    case 9: return "independencia";
    case 10: return "halloween";
    case 12: return "natal";
  }

  return "default";
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeTheme, setActiveTheme] = useState<Theme>("default");
  
  const setBodyThemeClass = useCallback((theme: Theme) => {
    Object.keys(themeDisplayNames).forEach(t => {
      document.body.classList.remove(`theme-${t}`);
    });
    document.body.classList.add(`theme-${theme}`);
    setActiveTheme(theme);
  }, []);
  
  useEffect(() => {
    // Define o tema automático inicial quando o componente é montado no cliente.
    const autoTheme = getAutomaticTheme();
    setBodyThemeClass(autoTheme);
  }, [setBodyThemeClass]);

  const applyTempTheme = (tempTheme: Theme) => {
    setBodyThemeClass(tempTheme);
  };

  const resetTheme = useCallback(() => {
    const autoTheme = getAutomaticTheme();
    setBodyThemeClass(autoTheme);
  }, [setBodyThemeClass]);

  const themeName = themeDisplayNames[activeTheme] || "Padrão";

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, themeName, applyTempTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};
