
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

  let selectedTheme: Theme = "default";

  // Regras de mês inteiro (prioridade menor)
  switch (month) {
    case 1: selectedTheme = "anonovo"; break;
    case 2: selectedTheme = "carnaval"; break;
    case 4: selectedTheme = "pascoa"; break;
    case 9: selectedTheme = "independencia"; break;
    case 10: selectedTheme = "halloween"; break;
    case 12: selectedTheme = "natal"; break;
    default: selectedTheme = "default";
  }

  // Regras de estação (prioridade maior, sobrescrevem se aplicável)
  if (day <= 5) {
    if (month === 3) selectedTheme = "outono";
    if (month === 6) selectedTheme = "inverno";
    if (month === 9) {
      // Independência tem prioridade sobre primavera no mesmo período
      if (selectedTheme !== "independencia") {
          selectedTheme = "primavera";
      }
    }
    if (month === 12) {
       // Natal tem prioridade sobre verão no mesmo período
       if (selectedTheme !== "natal") {
          selectedTheme = "verao";
       }
    }
  }


  return selectedTheme;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [activeTheme, setActiveTheme] = useState<Theme>("default");
  
  const setBodyThemeClass = useCallback((theme: Theme) => {
    // Otimização: não fazer nada se o tema já estiver ativo
    if (theme === activeTheme && document.body.classList.contains(`theme-${theme}`)) return;
    
    Object.keys(themeDisplayNames).forEach(t => {
      document.body.classList.remove(`theme-${t}`);
    });
    document.body.classList.add(`theme-${theme}`);
    setActiveTheme(theme);
  }, [activeTheme]);
  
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
