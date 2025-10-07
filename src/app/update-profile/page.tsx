
'use client';

import { UpdateProfileForm } from '@/components/UpdateProfileForm';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import Image from 'next/image';
import { FileText } from 'lucide-react';

export default function UpdateProfilePage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-muted/40 p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
            <div className="flex justify-center mb-4">
                <Image src="/logo_unimed_min.png" alt="Logo Unimed" width={150} height={38} />
            </div>
            <CardTitle className="flex items-center justify-center gap-2 text-xl">
                <FileText className="h-5 w-5"/>
                Atualização Cadastral Obrigatória
            </CardTitle>
          <CardDescription>
            Por favor, verifique e atualize suas informações para continuar.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <UpdateProfileForm />
        </CardContent>
      </Card>
    </div>
  );
}

    