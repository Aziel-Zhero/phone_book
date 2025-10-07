
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useFormStore } from '@/hooks/useFormStore';
import { FileText } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

export default function FormsPage() {
  const { isUpdateFormActive, toggleForm } = useFormStore();

  const handleToggle = () => {
    toggleForm();
    toast({
      title: "Configuração salva!",
      description: `O formulário de atualização foi ${!isUpdateFormActive ? 'ativado' : 'desativado'}.`,
    });
  };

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
            Ative este formulário para solicitar que todos os usuários atualizem suas informações ao acessar o dashboard.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 rounded-md border p-4">
            <div className="flex-1 space-y-1">
              <p className="text-sm font-medium leading-none">
                Status do Formulário
              </p>
              <p className="text-sm text-muted-foreground">
                {isUpdateFormActive ? 'Ativo. O pop-up será exibido para os usuários.' : 'Inativo. Nenhum pop-up será exibido.'}
              </p>
            </div>
            <Switch
              id="form-toggle"
              checked={isUpdateFormActive}
              onCheckedChange={handleToggle}
              aria-label="Ativar formulário de atualização"
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
