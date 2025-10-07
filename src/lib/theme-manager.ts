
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
  Shield,
  Heart,
  Eye,
  Ribbon,
} from 'lucide-react';
import { type Theme } from "@/hooks/useTheme";


export type ThemeInfo = {
  name: string;
  icon: LucideIcon;
  category: 'Padrão' | 'Datas Comemorativas' | 'Estações do Ano' | 'Campanhas' | 'Acessibilidade';
  period: string;
  phrase: string;
};

export const themeDisplayNames: Record<Theme, ThemeInfo> = {
  default: { name: 'Padrão', icon: Palmtree, category: 'Padrão', period: 'Padrão do sistema', phrase: '❤️ Sua saúde em primeiro lugar, sempre.' },
  natal: { name: 'Natal', icon: Snowflake, category: 'Datas Comemorativas', period: 'Dezembro', phrase: '🎁 “Natal — o melhor presente é saúde: faça seu check-up antes da ceia.”' },
  outubrorosa: { name: 'Outubro Rosa', icon: Heart, category: 'Campanhas', period: 'Outubro', phrase: '🎀 “Outubro Rosa — a prevenção é o melhor presente que você pode se dar.”' },
  halloween: { name: 'Halloween', icon: Ghost, category: 'Datas Comemorativas', period: 'Fim de Outubro', phrase: '👻 “Gostosuras ou travessuras? Escolha a prevenção e viva sem sustos.”' },
  anonovo: { name: 'Ano Novo', icon: Sparkles, category: 'Datas Comemorativas', period: 'Janeiro', phrase: '🥂 “Ano Novo — saúde nova: check-up em dia vale mais que promessa de virada.”' },
  carnaval: { name: 'Carnaval', icon: FerrisWheel, category: 'Datas Comemorativas', period: 'Fevereiro', phrase: '🎭 “Carnaval — caia na folia, não no pronto-socorro: previna-se e faça sua consulta.”' },
  pascoa: { name: 'Páscoa', icon: Egg, category: 'Datas Comemorativas', period: 'Abril', phrase: '🐇 “Páscoa — chocolate é bom, mas glicemia controlada é melhor: cuide-se nesta data.”' },
  independencia: { name: 'Independência', icon: Landmark, category: 'Datas Comemorativas', period: 'Setembro', phrase: '⚔️ “Independência — é ter saúde para viver bem: marque sua consulta e liberte-se das filas.”' },
  novembroazul: { name: 'Novembro Azul', icon: Shield, category: 'Campanhas', period: 'Novembro', phrase: '👨🏻‍🦳 Novembro Azul — azul não é só cor de camisa, é lembrete de que prevenir o câncer de próstata salva vidas.'},
  setembroamarelo: { name: 'Setembro Amarelo', icon: Ribbon, category: 'Campanhas', period: 'Setembro', phrase: '💛 “Setembro Amarelo — sua vida importa. Falar é a melhor solução.”' },
  verao: { name: 'Verão', icon: Sun, category: 'Estações do Ano', period: 'Início de Dezembro', phrase: '🏖️ “Verão — sol forte pede protetor solar, e sua saúde pede prevenção.”' },
  outono: { name: 'Outono', icon: Leaf, category: 'Estações do Ano', period: 'Início de Março', phrase: '🍃 “Outono — folhas caem, mas sua saúde não pode cair: aproveite e cuide-se.”' },
  inverno: { name: 'Inverno', icon: Snowflake, category: 'Estações do Ano', period: 'Início de Junho', phrase: '❄️ “Inverno — no frio, a gripe ronda: vacina e consulta são seu melhor cobertor.”' },
  primavera: { name: 'Primavera', icon: Sprout, category: 'Estações do Ano', period: 'Início de Setembro', phrase: '🌸 “Primavera — flores no ar, alergias também: cuide da sua saúde nesta estação.”' },
  protanopia: { name: 'Protanopia', icon: Eye, category: 'Acessibilidade', period: 'Sob Demanda', phrase: 'Tema otimizado para daltonismo (Vermelho-Verde).'},
  deuteranopia: { name: 'Deuteranopia', icon: Eye, category: 'Acessibilidade', period: 'Sob Demanda', phrase: 'Tema otimizado para daltonismo (Vermelho-Verde).'},
  tritanopia: { name: 'Tritanopia', icon: Eye, category: 'Acessibilidade', period: 'Sob Demanda', phrase: 'Tema otimizado para daltonismo (Azul-Amarelo).'},
};


export function getAutomaticTheme(): Theme {
  const now = new Date();
  const month = now.getMonth() + 1; // 1-12
  const day = now.getDate();

  let newTheme: Theme = "default";

  // Regra de prioridade: Datas comemorativas/Campanhas têm preferência sobre estações.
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
      if (day <= 7) {
        newTheme = "independencia";
      } else {
        newTheme = "setembroamarelo";
      }
      break;
    case 10: // Outubro
      if (day <= 27) {
        newTheme = "outubrorosa";
      } else {
        newTheme = "halloween";
      }
      break;
    case 11: // Novembro
      newTheme = "novembroazul";
      break;
    case 12: // Dezembro
      newTheme = "natal";
      break;
  }

  // Se nenhuma data comemorativa foi encontrada, checa as estações.
  if (newTheme === "default" && day <= 5) {
    switch (month) {
      case 3: // Março
        newTheme = "outono";
        break;
      case 6: // Junho
        newTheme = "inverno";
        break;
      case 9: // Setembro - Campanhas têm prioridade
        if (newTheme === 'default') newTheme = "primavera";
        break;
      case 12: // Dezembro - Natal tem prioridade
        if (newTheme === 'default') newTheme = "verao";
        break;
    }
  }

  return newTheme;
}


// --- Funções de Cor para Tema Personalizado ---

export function hexToHsl(hex: string): [number, number, number] {
    hex = hex.replace(/^#/, '');
    const r = parseInt(hex.substring(0, 2), 16) / 255;
    const g = parseInt(hex.substring(2, 4), 16) / 255;
    const b = parseInt(hex.substring(4, 6), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h = 0, s = 0, l = (max + min) / 2;

    if (max !== min) {
        const d = max - min;
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        switch (max) {
            case r: h = (g - b) / d + (g < b ? 6 : 0); break;
            case g: h = (b - r) / d + 2; break;
            case b: h = (r - g) / d + 4; break;
        }
        h /= 6;
    }

    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}

export function getLuminance(hex: string): number {
    const r = parseInt(hex.substring(1, 3), 16);
    const g = parseInt(hex.substring(3, 5), 16);
    const b = parseInt(hex.substring(5, 7), 16);
    // Fórmula de luminância relativa (W3C)
    return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
}

    