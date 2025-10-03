
'use client';

import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { AlertTriangle } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
          <AlertTriangle className="h-16 w-16 text-primary" />
        </div>
        <div className="space-y-2">
            <h1 className="text-4xl font-bold text-primary">404</h1>
            <h2 className="text-2xl font-semibold text-foreground">Página Não Encontrada</h2>
            <p className="text-muted-foreground">
            Desculpe, a página que você está procurando não existe ou foi movida.
            </p>
        </div>
        <Button asChild>
          <Link href="/dashboard">Voltar para o Início</Link>
        </Button>
      </div>
    </div>
  );
}
