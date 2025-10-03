
'use client';

import { Button } from '@/components/ui/button';
import { ServerCrash } from 'lucide-react';
import { useEffect } from 'react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log the error to an error reporting service
    console.error(error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground p-4">
      <div className="text-center space-y-6 max-w-md">
        <div className="flex justify-center">
            <ServerCrash className="h-16 w-16 text-destructive" />
        </div>
        <div className="space-y-2">
            <h1 className="text-4xl font-bold text-destructive">500</h1>
            <h2 className="text-2xl font-semibold text-foreground">Ocorreu um Erro</h2>
            <p className="text-muted-foreground">
                Desculpe, algo deu errado no nosso lado. Nossa equipe já foi notificada.
            </p>
        </div>
        <Button onClick={() => reset()}>
          Tentar Novamente
        </Button>
      </div>
    </div>
  );
}
