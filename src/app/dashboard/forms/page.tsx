
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { useFormStore } from '@/hooks/useFormStore';
import { FileText, CalendarOff, CalendarCheck } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { format } from 'date-fns';
import { ptBR } from 'date-fns/locale';

export default function FormsPage() {
  const {
    fourMonthCycleEnabled,
    manualCampaignEnabled,
    manualCampaignEndDate,
    toggleFourMonthCycle,
    toggleManualCampaign,
  } = useFormStore();

  const handleCycleToggle = () => {
    toggleFourMonthCycle();
    toast({
      title: "Configuração salva!",
      description: `O ciclo de atualização quadrimestral foi ${!fourMonthCycleEnabled ? 'ativado' : 'desativado'}.`,
    });
  };

  const handleCampaignToggle = () => {
    toggleManualCampaign();
    if (!manualCampaignEnabled) {
      toast({
        title: "Ciclo de atualização de 1 semana ativado!",
        description: "O formulário de atualização será exibido para todos por 7 dias.",
      });
    } else {
      toast({
        title: "Ciclo de atualização desativado.",
        description: "A solicitação de atualização foi interrompida.",
      });
    }
  };
  
  const isFormActive = fourMonthCycleEnabled || manualCampaignEnabled;

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <FileText className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Gerenciador de Formulários</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Formulário de Atualização Cadastral</CardTitle>
          <CardDescription>
            Ative para solicitar que usuários atualizem suas informações ao acessar o sistema.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="flex items-center space-x-4 rounded-md border p-4">
            <CalendarCheck className="h-6 w-6 text-primary" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                Ciclo de Atualização Automática (4 meses)
              </p>
              <p className="text-sm text-muted-foreground">
                Se ativo, solicitará a atualização a cada 4 meses.
              </p>
            </div>
            <Switch
              id="cycle-toggle"
              checked={fourMonthCycleEnabled}
              onCheckedChange={handleCycleToggle}
              aria-label="Ativar ciclo de atualização quadrimestral"
            />
          </div>
          
          <div className="flex items-center space-x-4 rounded-md border p-4">
             <CalendarOff className="h-6 w-6 text-amber-600" />
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                Ciclo de Atualização de 1 Semana
              </p>
               <p className="text-sm text-muted-foreground">
                {manualCampaignEnabled && manualCampaignEndDate
                  ? `Ciclo de atualização ativo. Termina em: ${format(new Date(manualCampaignEndDate), "dd/MM/yyyy 'às' HH:mm", { locale: ptBR })}.`
                  : "Ative para capturar dados por uma semana."}
              </p>
            </div>
            <Switch
              id="campaign-toggle"
              checked={manualCampaignEnabled}
              onCheckedChange={handleCampaignToggle}
              aria-label="Ativar ciclo de atualização de uma semana"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
