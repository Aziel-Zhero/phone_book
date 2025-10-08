
'use client';

import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { User, Loader2, AlertTriangle } from 'lucide-react';
import PixelBlast from "@/components/pixel-blast";
import { useToast } from "@/hooks/use-toast";
import { useFormStore } from '@/hooks/useFormStore';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import './PixelBlast.css';

const UpdateRequiredPopup = () => {
  const { isFormActive } = useFormStore();
  const [isOpen, setIsOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    // This effect runs on the client and checks the form status
    // isFormActive is now a function that computes the active state
    const shouldShowPopup = isFormActive();
    
    const hasCompleted = sessionStorage.getItem('profileUpdated');
    
    if (shouldShowPopup && hasCompleted !== 'true') {
      setIsOpen(true);
    }
  }, [isFormActive]);

  const handleGoToForm = () => {
    router.push('/update-profile');
  };

  return (
    <Dialog open={isOpen}>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()} hideCloseButton>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <AlertTriangle className="text-amber-500" />
            Atualização Cadastral Necessária
          </DialogTitle>
          <DialogDescription>
            Para continuar, você precisa atualizar suas informações cadastrais. É um processo rápido e importante para mantermos seus dados em dia.
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={handleGoToForm} className="w-full">
            Ir para o formulário
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};


export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.target as HTMLFormElement);
    const login = formData.get('login');
    const senha = formData.get('senha');

    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ login, senha }),
      });

      if (response.ok) {
        router.push('/dashboard');
      } else {
        const errorData = await response.json();
        toast({
          variant: "destructive",
          title: "Erro de Login",
          description: errorData.message || "Usuário ou senha inválidos.",
        });
      }
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Erro de Conexão",
        description: "Não foi possível conectar ao servidor. Tente novamente mais tarde.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
       <UpdateRequiredPopup />
      <div style={{ width: '100%', height: '100vh', position: 'fixed', top: 0, left: 0, zIndex: 0 }}>
        <PixelBlast
          variant="circle"
          pixelSize={5}
          color="#0E7104"
          patternScale={8}
          patternDensity={1.2}
          pixelSizeJitter={0}
          enableRipples
          rippleSpeed={0.4}
          rippleThickness={0.12}
          rippleIntensityScale={1.5}
          liquid
          liquidStrength={0.12}
          liquidRadius={1.2}
          liquidWobbleSpeed={5}
          speed={0.9}
          edgeFade={0.25}
          transparent
        />
      </div>
      <main className="flex items-center justify-center p-4 z-10 flex-1">
        <div className="relative">
          <div className="w-full max-w-sm bg-background rounded-3xl shadow-lg border-4 border-border overflow-hidden relative">
            <div className="bg-primary p-6 relative h-[22rem] flex flex-col justify-between">
              <div className="flex justify-start">
                 <Image src="/detail.png" alt="Detalhe" width={32} height={16} />
              </div>
              <div className="flex flex-col items-center gap-4">
                <Image src="/logo_unimed_min.png" alt="Logo Unimed" width={120} height={31} />
                <div className="w-20 h-20 bg-primary/80 border-2 border-green-300 rounded-full flex items-center justify-center z-10">
                  <User className="w-10 h-10 text-primary-foreground" />
                </div>
              </div>
               <div></div>
            </div>

            <div className="bg-card p-8 pt-10">
              <form method="POST" onSubmit={handleLogin} className="flex flex-col gap-6">
                <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Label htmlFor="login" className="w-20 text-muted-foreground whitespace-nowrap text-sm text-right">Usuário</Label>
                  <Input type="text" id="login" name="login" autoComplete="username"
                    className="p-2 text-xs bg-transparent border-t-0 border-l-0 border-b-2 border-r-2 border-primary/50 rounded-none rounded-br-3xl focus-visible:ring-0 focus-visible:ring-offset-0"
                    placeholder="Digite seu usuário" required autoFocus disabled={isLoading} />
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Label htmlFor="senha" className="w-20 text-muted-foreground whitespace-nowrap text-sm text-right">Senha</Label>
                  <Input type="password" id="senha" name="senha" autoComplete="current-password"
                    className="p-2 text-xs bg-transparent border-t-0 border-l-0 border-b-2 border-r-2 border-primary/50 rounded-none rounded-br-3xl focus-visible:ring-0 focus-visible:ring-offset-0" placeholder="Digite sua senha" required disabled={isLoading} />
                </div>

                <Button type="submit"
                  className="w-3/4 mx-auto bg-primary text-primary-foreground font-semibold py-2 rounded-3xl hover:bg-primary/90 focus:ring-2 focus:ring-primary/50 text-base h-auto"
                  disabled={isLoading}>
                  {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Acessar"}
                </Button>
              </form>

              <div className="mt-4 text-center">
                <Link href="http://192.168.30.234/glpi/index.php?noAUTO=1" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline">
                  Esqueceu a senha?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-foreground text-sm py-3 text-center z-10">
        <p className="font-bold">&copy; 2025 Tecnologia da Informação Unimed - Pindamonhangaba |{' '}
          <a href="#" className="hover:underline">Política de Privacidade</a>
        </p>
      </footer>
    </div>
  );
}
