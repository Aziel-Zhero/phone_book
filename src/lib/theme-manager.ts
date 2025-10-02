import { type Theme } from "@/hooks/useTheme";

export const themeDisplayNames: Record<Theme, string> = {
  default: "Padrão",
  natal: "Natal",
  halloween: "Halloween",
  verao: "Verão",
  anonovo: "Ano Novo",
  carnaval: "Carnaval",
  pascoa: "Páscoa",
  independencia: "Independência",
  outono: "Outono",
  inverno: "Inverno",
  primavera: "Primavera",
};

export function getAutomaticTheme(): Theme {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();

  let newTheme: Theme = "default";

  // Regra de prioridade: Datas comemorativas têm preferência sobre estações.
  // A ordem do switch/if importa.

  // 1. Datas Comemorativas (mês inteiro)
  switch (month) {
    case 1: // Janeiro
      newTheme = "anonovo";
      break;
    case 2: // Fevereiro
      newTheme = "carnaval";
      break;
    case 4: // Abril
      newTheme = "pascoa";
      break;
    case 9: // Setembro
      newTheme = "independencia";
      break;
    case 10: // Outubro
      newTheme = "halloween";
      break;
    case 12: // Dezembro
      newTheme = "natal";
      break;
  }

  // 2. Estações (apenas nos primeiros 5 dias do mês de início,
  // e somente se não for uma data comemorativa).
  if (newTheme === "default" && day <= 5) {
    switch (month) {
      case 3: // Março
        newTheme = "outono";
        break;
      case 6: // Junho
        newTheme = "inverno";
        break;
      case 9: // Setembro
        // A independência (mês todo) já tem prioridade
        newTheme = "primavera";
        break;
      case 12: // Dezembro
        // O natal (mês todo) já tem prioridade
        newTheme = "verao";
        break;
    }
  }

  return newTheme;
}
