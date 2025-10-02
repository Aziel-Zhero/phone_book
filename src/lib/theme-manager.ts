
'use client';

import {
  type LucideIcon,
  Sun,
  Moon,
  Sprout,
  Leaf,
  Snowflake,
  PartyPopper,
  Ghost,
  Landmark,
  FerrisWheel,
  Egg,
  Sparkles,
  Palmtree,
  Calendar,
} from 'lucide-react';
import { type Theme } from "@/hooks/useTheme";


export type ThemeInfo = {
  name: string;
  icon: LucideIcon;
  category: 'Padrão' | 'Datas Comemorativas' | 'Estações do Ano';
  period: string;
  phrase: string;
};

export const themeDisplayNames: Record<Theme, ThemeInfo> = {
  default: { name: 'Padrão', icon: Palmtree, category: 'Padrão', period: 'Padrão do sistema', phrase: '❤️ Sua saúde em primeiro lugar, sempre.' },
  natal: { name: 'Natal', icon: Snowflake, category: 'Datas Comemorativas', period: 'Dezembro', phrase: '🎁 “Natal — o melhor presente é saúde: faça seu check-up antes da ceia.”' },
  halloween: { name: 'Halloween | Outubro Rosa', icon: Ghost, category: 'Datas Comemorativas', period: 'Outubro', phrase: '👻 “Outubro Rosa — buu! O fantasma só assusta, mas a prevenção do câncer de mama protege de verdade.”' },
  anonovo: { name: 'Ano Novo', icon: Sparkles, category: 'Datas Comemorativas', period: 'Janeiro', phrase: '🥂 “Ano Novo — saúde nova: check-up em dia vale mais que promessa de virada.”' },
  carnaval: { name: 'Carnaval', icon: FerrisWheel, category: 'Datas Comemorativas', period: 'Fevereiro', phrase: '🎭 “Carnaval — caia na folia, não no pronto-socorro: previna-se e faça sua consulta.”' },
  pascoa: { name: 'Páscoa', icon: Egg, category: 'Datas Comemorativas', period: 'Abril', phrase: '🐇 “Páscoa — chocolate é bom, mas glicemia controlada é melhor: cuide-se nesta data.”' },
  independencia: { name: 'Independência', icon: Landmark, category: 'Datas Comemorativas', period: 'Setembro', phrase: '⚔️ “Independência — é ter saúde para viver bem: marque sua consulta e liberte-se das filas.”' },
  verao: { name: 'Verão', icon: Sun, category: 'Estações do Ano', period: 'Início de Dezembro', phrase: '☀️ “Verão — sol forte pede protetor solar, e sua saúde pede prevenção.”' },
  outono: { name: 'Outono', icon: Leaf, category: 'Estações do Ano', period: 'Início de Março', phrase: '🍃 “Outono — folhas caem, mas sua saúde não pode cair: aproveite e cuide-se.”' },
  inverno: { name: 'Inverno', icon: Snowflake, category: 'Estações do Ano', period: 'Início de Junho', phrase: '❄️ “Inverno — no frio, a gripe ronda: vacina e consulta são seu melhor cobertor.”' },
  primavera: { name: 'Primavera', icon: Sprout, category: 'Estações do Ano', period: 'Início de Setembro', phrase: '🌸 “Primavera — flores no ar, alergias também: cuide da sua saúde nesta estação.”' },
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
        // A independência (mês todo) já tem prioridade, então isso só se aplica se a outra regra falhar
        newTheme = "primavera";
        break;
      case 12: // Dezembro
        // O natal (mês todo) já tem prioridade, então isso só se aplica se a outra regra falhar
        newTheme = "verao";
        break;
    }
  }

  return newTheme;
}
