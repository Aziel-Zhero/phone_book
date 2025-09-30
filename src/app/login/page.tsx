
'use client';

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { User } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-badge-background">
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="relative">
          {/* Lanyard Strap */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-full w-24 h-12 bg-primary-foreground/20 rounded-t-full" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[calc(100%-24px)] w-4 h-8 bg-primary-foreground/30 z-10" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[calc(100%-32px)] w-20 h-4 bg-primary-foreground/30 rounded-full z-10" />

          {/* Badge */}
          <div className="w-full max-w-[24rem] bg-white rounded-3xl shadow-lg border-4 border-gray-300 overflow-hidden relative py-6">
            <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-primary rotate-45"></div>

            <div className="bg-primary p-3 relative">
              <div className="flex justify-start mb-2">
                <div className="w-8 h-4 bg-white/20 rounded-full" />
              </div>
              <div className="flex justify-center">
                <Image src="/logocoop.png" alt="Logo Unimed" width={96} height={25} />
              </div>
              <div className="w-16 h-16 mx-auto mt-4 bg-primary/80 border-2 border-green-300 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            </div>

            <div className="bg-white p-4">
              <form method="POST" action="" onSubmit={handleLogin} className="flex flex-col gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <Label htmlFor="inputEmail" className="text-gray-700 whitespace-nowrap text-sm">Usuário</Label>
                  <Input type="text" id="inputEmail" name="login" autoComplete="username"
                    className="flex-grow p-2 focus:outline-none text-xs bg-transparent border-0 border-b-2 border-r-2 border-primary/50 rounded-br-3xl" placeholder="Digite seu usuário" required autoFocus />
                </div>

                <div className="flex items-center gap-2">
                  <Label htmlFor="inputPassword" className="text-gray-700 whitespace-nowrap text-sm">Senha</Label>
                  <Input type="password" id="inputPassword" name="senha" autoComplete="current-password"
                    className="flex-grow p-2 focus:outline-none text-xs bg-transparent border-0 border-b-2 border-r-2 border-primary/50 rounded-br-3xl" placeholder="Digite sua senha" required />
                </div>

                <Button type="submit"
                  className="w-3/4 mx-auto bg-primary text-white font-semibold py-2 rounded-3xl hover:bg-primary/90 focus:ring-2 focus:ring-primary/50 text-sm h-auto">
                  Acessar
                </Button>
              </form>

              <div className="mt-3 text-center">
                <Link href="https://glpi.unimedpinda.com.br" target="_blank" rel="noopener noreferrer"
                  className="text-xs text-primary hover:underline">
                  Esqueceu a senha?
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-white text-sm py-3 text-center">
        <p>&copy; 2025 Tecnologia da Informação Unimed - Pindamonhangaba |{' '}
          <a href="#" className="hover:underline">Política de Privacidade</a>
        </p>
      </footer>
    </div>
  );
}
