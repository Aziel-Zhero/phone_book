
'use client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from 'next/image';
import { Scan, User } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="min-h-screen flex flex-col bg-badge-background">
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-[20rem] bg-white rounded-3xl shadow-lg border-4 border-gray-300 overflow-hidden relative">
          <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-green-600 rotate-45"></div>
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 w-20 h-20 bg-green-500 -z-10"></div>

          <div className="bg-green-600 p-3 relative">
            <div className="flex justify-start mb-2">
              <Scan className="w-8 h-8 text-white/50" />
            </div>
            <div className="flex justify-center">
              <Image src="/logocoop.png" alt="Logo Unimed" width={96} height={96} className="w-24" />
            </div>
            <div className="w-16 h-16 mx-auto mt-4 bg-green-700 border-2 border-green-300 rounded-full flex items-center justify-center">
               <User className="w-8 h-8 text-white" />
            </div>
          </div>

          <div className="bg-white p-4">
            <form method="POST" onSubmit={handleLogin} className="flex flex-col gap-4 text-sm">
              <div className="flex items-center gap-2">
                <Label htmlFor="inputEmail" className="text-gray-700 whitespace-nowrap text-sm">Usuário</Label>
                <Input type="text" id="inputEmail" name="login" autoComplete="username"
                  className="flex-grow p-2 border-b-2 border-r-2 border-green-700 rounded-none rounded-br-3xl focus:outline-none text-xs focus-visible:ring-0 focus-visible:ring-offset-0" placeholder="Digite seu usuário" required />
              </div>

              <div className="flex items-center gap-2">
                <Label htmlFor="inputPassword" className="text-gray-700 whitespace-nowrap text-sm">Senha</Label>
                <Input type="password" id="inputPassword" name="senha" autoComplete="current-password"
                  className="flex-grow p-2 border-b-2 border-r-2 border-green-700 rounded-none rounded-br-3xl focus:outline-none text-xs focus-visible:ring-0 focus-visible:ring-offset-0" placeholder="Digite sua senha" required />
              </div>

              <Button type="submit"
                className="w-3/4 mx-auto bg-green-600 text-white font-semibold py-2 rounded-3xl hover:bg-green-700 focus:ring-2 focus:ring-green-500 text-sm">
                Acessar
              </Button>
            </form>

            <div className="mt-3 text-center">
              <a href="https://glpi.unimedpinda.com.br"
                 target="_blank" rel="noopener noreferrer"
                className="text-xs text-green-600 hover:underline">
                Esqueceu a senha?
              </a>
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
