
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { User } from 'lucide-react';
import PixelBlast from "@/components/pixel-blast";
import './PixelBlast.css';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-white">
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
      <main className="flex-grow flex items-center justify-center p-4 z-10">
        <div className="relative mt-20">
          {/* Lanyard Strap */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[calc(100%-32px)] w-20 h-12 bg-primary-foreground/30 rounded-full z-10" />

          {/* Badge */}
          <div className="w-full max-w-sm bg-white rounded-3xl shadow-lg border-4 border-gray-300 overflow-hidden relative">
            <div className="bg-primary p-6 relative h-72 flex flex-col justify-between">
              <div className="flex justify-start">
                 <Image src="/detail.png" alt="Detalhe" width={32} height={16} />
              </div>
              <div className="flex flex-col items-center gap-4">
                <Image src="/logo_unimed_min.png" alt="Logo Unimed" width={120} height={31} />
                <div className="w-20 h-20 bg-primary/80 border-2 border-green-300 rounded-full flex items-center justify-center z-10">
                  <User className="w-10 h-10 text-white" />
                </div>
              </div>
               {/* Empty div for spacing */}
               <div></div>
            </div>

            <div className="bg-white p-8 pt-10">
              <form method="POST" onSubmit={handleLogin} className="flex flex-col gap-6">
                <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Label htmlFor="inputEmail" className="w-20 text-gray-700 whitespace-nowrap text-sm text-right">Usuário</Label>
                  <Input type="text" id="inputEmail" name="login" autoComplete="username"
                    className="p-2 text-xs bg-transparent border-t-0 border-l-0 border-b-2 border-r-2 border-primary/50 rounded-none rounded-br-3xl focus-visible:ring-0 focus-visible:ring-offset-0"
                    placeholder="Digite seu usuário" required autoFocus />
                </div>

                <div className="grid grid-cols-[auto_1fr] items-center gap-2">
                  <Label htmlFor="inputPassword" className="w-20 text-gray-700 whitespace-nowrap text-sm text-right">Senha</Label>
                  <Input type="password" id="inputPassword" name="senha" autoComplete="current-password"
                    className="p-2 text-xs bg-transparent border-t-0 border-l-0 border-b-2 border-r-2 border-primary/50 rounded-none rounded-br-3xl focus-visible:ring-0 focus-visible:ring-offset-0" placeholder="Digite sua senha" required />
                </div>

                <Button type="submit"
                  className="w-3/4 mx-auto bg-primary text-white font-semibold py-2 rounded-3xl hover:bg-primary/90 focus:ring-2 focus:ring-primary/50 text-base h-auto">
                  Acessar
                </Button>
              </form>

              <div className="mt-4 text-center">
                <Link href="https://glpi.unimedpinda.com.br" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline">
                  Esqueceu a senha?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-gray-600 text-sm py-3 text-center z-10">
        <p className="font-bold">&copy; 2025 Tecnologia da Informação Unimed - Pindamonhangaba |{' '}
          <a href="#" className="hover:underline">Política de Privacidade</a>
        </p>
      </footer>
    </div>
  );
}
