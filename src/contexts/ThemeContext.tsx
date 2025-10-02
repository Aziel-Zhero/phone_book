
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

  // Comemorativas (mês inteiro)
  if (month === 1) return "anonovo";
  if (month === 2) return "carnaval";
  if (month === 4) return "pascoa";
  if (month === 9) return "independencia";
  if (month === 10) return "halloween";
  if (month === 12) return "natal";

  // Estações (primeiros 5 dias)
  if (month === 3 && day <= 5) return "outono";
  if (month === 6 && day <= 5) return "inverno";
  if (month === 9 && day <= 5) return "primavera";
  if (month === 12 && day <= 5) return "verao";

  return "default";
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeTheme, setActiveTheme] = useState<Theme>("default");

  const setBodyThemeClass = useCallback((theme: Theme) => {
    // Remove all theme- classes
    document.body.className.split(' ').forEach(cls => {
      if (cls.startsWith('theme-')) {
        document.body.classList.remove(cls);
      }
    });
    // Add the new theme class
    document.body.classList.add(`theme-${theme}`);
    setActiveTheme(theme);
  }, []);

  useEffect(() => {
    // Set the initial theme on mount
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
