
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
  natal: { name: 'Natal', icon: Snowflake, category: 'Datas Comemorativas', period: '20/12 a 27/12', phrase: '🎁 “Natal — o melhor presente é saúde: faça seu check-up antes da ceia.”' },
  outubrorosa: { name: 'Outubro Rosa', icon: Heart, category: 'Campanhas', period: '01/10 a 27/10', phrase: '👩🏻‍🦰 “Outubro Rosa — a prevenção é o melhor presente que você pode se dar.”' },
  agostodourado: { name: 'Agosto Dourado', icon: Ribbon, category: 'Campanhas', period: 'Agosto', phrase: '💛 “Agosto Dourado — amamentar é um ato de amor que vale ouro.”' },
  halloween: { name: 'Halloween', icon: Ghost, category: 'Datas Comemorativas', period: '28/10 a 31/10', phrase: '👻 “Gostosuras ou travessuras? Escolha a prevenção e viva sem sustos.”' },
  anonovo: { name: 'Ano Novo', icon: Sparkles, category: 'Datas Comemorativas', period: '28/12 a 03/01', phrase: '🥂 “Ano Novo — saúde nova: check-up em dia vale mais que promessa de virada.”' },
  carnaval: { name: 'Carnaval', icon: FerrisWheel, category: 'Datas Comemorativas', period: 'Fevereiro', phrase: '🎭 “Carnaval — caia na folia, não no pronto-socorro: previna-se e faça sua consulta.”' },
  pascoa: { name: 'Páscoa', icon: Egg, category: 'Datas Comemorativas', period: 'Abril', phrase: '🐇 “Páscoa — chocolate é bom, mas glicemia controlada é melhor: cuide-se nesta data.”' },
  independencia: { name: 'Independência', icon: Landmark, category: 'Datas Comemorativas', period: '01/09 a 07/09', phrase: '⚔️ “Independência — é ter saúde para viver bem: marque sua consulta e liberte-se das filas.”' },
  novembroazul: { name: 'Novembro Azul', icon: Shield, category: 'Campanhas', period: 'Novembro', phrase: '👨🏻‍🦳 Novembro Azul — azul não é só cor de camisa, é lembrete de que prevenir o câncer de próstata salva vidas.'},
  setembroamarelo: { name: 'Setembro Amarelo', icon: Ribbon, category: 'Campanhas', period: '08/09 a 30/09', phrase: '💎 “Setembro Amarelo — sua vida importa. Falar é a melhor solução.”' },
  verao: { name: 'Verão', icon: Sun, category: 'Estações do Ano', period: '01/12 a 19/12', phrase: '🏖️ “Verão — sol forte pede protetor solar, e sua saúde pede prevenção.”' },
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

  // Fim de ano / Ano Novo (Dezembro 28 - Janeiro 3)
  if ((month === 12 && day >= 28) || (month === 1 && day <= 3)) {
    return "anonovo";
  }

  // Lógica para os outros meses
  switch (month) {
    case 2: // Fevereiro
      return "carnaval";
    case 4: // Abril
      return "pascoa";
    case 8: // Agosto
      return "agostodourado";
    case 9: // Setembro
      if (day >= 1 && day <= 7) return "independencia";
      if (day >= 8 && day <= 30) return "setembroamarelo";
      break;
    case 10: // Outubro
      if (day >= 1 && day <= 27) return "outubrorosa";
      if (day >= 28 && day <= 31) return "halloween";
      break;
    case 11: // Novembro
      return "novembroazul";
    case 12: // Dezembro
      if (day >= 1 && day <= 19) return "verao";
      if (day >= 20 && day <= 27) return "natal";
      break;
  }

  // Estações no início do mês, se nenhuma data comemorativa for aplicada
  if (day <= 5) {
    switch (month) {
      case 3:
        return "outono";
      case 6:
        return "inverno";
      case 9: // Primavera (não entra aqui por causa do Setembro Amarelo)
        break; 
    }
  }
  
  // Se não for nenhuma data especial, retorna o tema primavera se for o caso
  // ou o default
  if (month === 9 || month === 10 || month === 11) {
    return 'primavera';
  }


  return "default";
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

    
