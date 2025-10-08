
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { KeyRound } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function ChangePasswordPage() {
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui iria a lógica de chamada de API para alterar a senha.
    // Por enquanto, apenas exibimos uma notificação de sucesso.
    toast({
      title: "Sucesso!",
      description: "Sua senha foi alterada com sucesso.",
    });
  };

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <KeyRound className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Alterar Senha</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Redefinir sua Senha</CardTitle>
          <CardDescription>
            Para sua segurança, recomendamos o uso de uma senha forte, que não seja utilizada em outros sites.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="current-password">Senha Atual</Label>
                <Input id="current-password" type="password" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Nova Senha</Label>
                <Input id="new-password" type="password" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
                <Input id="confirm-password" type="password" required />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button type="submit">Salvar Alterações</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
