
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

  let currentTheme: Theme = "default";

  if (month === 1) currentTheme = "anonovo";
  else if (month === 2) currentTheme = "carnaval";
  else if (month === 4) currentTheme = "pascoa";
  else if (month === 9) currentTheme = "independencia";
  else if (month === 10) currentTheme = "halloween";
  else if (month === 12) currentTheme = "natal";

  if (month === 3 && day <= 5) currentTheme = "outono";
  if (month === 6 && day <= 5) currentTheme = "inverno";
  if (month === 9 && day <= 5) currentTheme = "primavera";
  if (month === 12 && day <= 5) currentTheme = "verao";

  return currentTheme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeTheme, setActiveTheme] = useState<Theme>("default");

  const setBodyThemeClass = (theme: Theme) => {
    document.body.classList.forEach(cls => {
      if (cls.startsWith("theme-")) {
        document.body.classList.remove(cls);
      }
    });
    document.body.classList.add(`theme-${theme}`);
  };

  useEffect(() => {
    const autoTheme = getAutomaticTheme();
    setActiveTheme(autoTheme);
    setBodyThemeClass(autoTheme);
  }, []);

  const applyTempTheme = (tempTheme: Theme) => {
    setActiveTheme(tempTheme);
    setBodyThemeClass(tempTheme);
  };

  const resetTheme = useCallback(() => {
    const autoTheme = getAutomaticTheme();
    setActiveTheme(autoTheme);
    setBodyThemeClass(autoTheme);
  }, []);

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
