
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface UpdateProfileFormProps {
    onFormSubmit?: () => void;
}

export function UpdateProfileForm({ onFormSubmit }: UpdateProfileFormProps) {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulating an API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    // In a real scenario, you would get form data and send it to an API
    // const formData = new FormData(e.target as HTMLFormElement);
    // const data = Object.fromEntries(formData.entries());
    // console.log(data);

    setIsLoading(false);
    toast({
      title: 'Sucesso!',
      description: 'Seu cadastro foi atualizado.',
    });
    
    // Mark as completed in the session and redirect back to login
    sessionStorage.setItem('profileUpdated', 'true');
    router.push('/login');
  };

  return (
    <form onSubmit={handleSubmit} className="grid gap-4 py-4">
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="nome" className="text-right">
          Nome
        </Label>
        <Input id="nome" defaultValue="Nome do Usuário" className="col-span-3" required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="setor" className="text-right">
          Setor
        </Label>
        <Input id="setor" defaultValue="Tecnologia da Informação" className="col-span-3" required />
      </div>
      <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="ramal" className="text-right">
          Ramal
        </Label>
        <Input id="ramal" defaultValue="1234" className="col-span-3" />
      </div>
       <div className="grid grid-cols-4 items-center gap-4">
        <Label htmlFor="telefone" className="text-right">
          Telefone
        </Label>
        <Input id="telefone" type="tel" defaultValue="(12) 99999-8888" className="col-span-3" />
      </div>
      <div className="flex justify-end mt-2">
        <Button type="submit" disabled={isLoading}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Salvar e Continuar"}
        </Button>
      </div>
    </form>
  );
}

    