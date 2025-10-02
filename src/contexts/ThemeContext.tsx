
"use client";
import { createContext, useContext, useState, useEffect, useCallback } from "react";
import { useAutoThemeWatcher } from "@/hooks/use-auto-theme-watcher";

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

  let selectedTheme: Theme = "default";

  // Regras de mês inteiro (prioridade menor)
  switch (month) {
    case 1: selectedTheme = "anonovo"; break;
    case 2: selectedTheme = "carnaval"; break;
    case 4: selectedTheme = "pascoa"; break;
    case 9: selectedTheme = "independencia"; break;
    case 10: selectedTheme = "halloween"; break;
    case 12: selectedTheme = "natal"; break;
  }

  // Regras de estação (prioridade maior, sobrescrevem se aplicável)
  // Independência e Natal têm prioridade sobre as estações.
  if (day <= 5) {
    if (month === 3) selectedTheme = "outono";
    else if (month === 6) selectedTheme = "inverno";
    else if (month === 9 && selectedTheme !== "independencia") selectedTheme = "primavera";
    else if (month === 12 && selectedTheme !== "natal") selectedTheme = "verao";
  }

  return selectedTheme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

const ThemeWatcherComponent = () => {
  useAutoThemeWatcher();
  return null;
}

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeTheme, setActiveTheme] = useState<Theme>("default");
  
  const setBodyThemeClass = useCallback((theme: Theme) => {
    setActiveTheme(prevTheme => {
      if (prevTheme === theme && typeof document !== 'undefined' && document.body.classList.contains(`theme-${theme}`)) {
        return prevTheme;
      }
      if (typeof document !== 'undefined') {
        Object.keys(themeDisplayNames).forEach(t => {
          document.body.classList.remove(`theme-${t}`);
        });
        document.body.classList.add(`theme-${theme}`);
      }
      return theme;
    });
  }, []);
  
  const resetTheme = useCallback(() => {
    const autoTheme = getAutomaticTheme();
    setBodyThemeClass(autoTheme);
  }, [setBodyThemeClass]);

  const themeName = themeDisplayNames[activeTheme] || "Padrão";

  return (
    <ThemeContext.Provider value={{ theme: activeTheme, themeName, applyTempTheme: setBodyThemeClass, resetTheme }}>
      <ThemeWatcherComponent />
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
