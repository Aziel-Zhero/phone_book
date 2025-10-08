
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { KeyRound, Loader2 } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

export default function ChangePasswordPage() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const currentPassword = formData.get('current-password');
    const newPassword = formData.get('new-password');
    const confirmPassword = formData.get('confirm-password');

    if (newPassword !== confirmPassword) {
      toast({
        variant: "destructive",
        title: "Erro",
        description: "A nova senha e a confirmação não correspondem.",
      });
      setIsLoading(false);
      return;
    }

    try {
      // Aqui iria a lógica de chamada de API para alterar a senha no banco de dados.
      // Por enquanto, vamos simular que foi um sucesso.

      // Após a senha ser alterada com sucesso, notifica a API para enviar o e-mail.
      const response = await fetch('/api/user/notify-password-change', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        // Em um cenário real, você enviaria o ID ou nome do usuário logado.
        body: JSON.stringify({ userName: 'Nome do Usuário' }),
      });

      if (!response.ok) {
        throw new Error('Falha ao notificar a alteração de senha.');
      }

      toast({
        title: "Sucesso!",
        description: "Sua senha foi alterada com sucesso.",
      });

    } catch (error) {
       console.error("Erro ao alterar senha:", error);
       toast({
          variant: "destructive",
          title: "Uh oh! Algo deu errado.",
          description: "Não foi possível alterar a senha. Tente novamente mais tarde.",
       });
    } finally {
      setIsLoading(false);
      (e.target as HTMLFormElement).reset();
    }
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
                <Input id="current-password" name="current-password" type="password" required disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="new-password">Nova Senha</Label>
                <Input id="new-password" name="new-password" type="password" required disabled={isLoading} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirm-password">Confirmar Nova Senha</Label>
                <Input id="confirm-password" name="confirm-password" type="password" required disabled={isLoading} />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button type="submit" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                Salvar Alterações
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
