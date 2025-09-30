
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
        <div className="w-full max-w-sm bg-white rounded-2xl shadow-2xl overflow-hidden">
          
          <div className="bg-primary p-6">
            <div className="flex justify-between items-center mb-4">
               <Image src="/logocoop.png" alt="Logo Unimed" width={120} height={32} />
               <Scan className="w-6 h-6 text-white/50" />
            </div>
            <div className="w-20 h-20 mx-auto bg-primary-foreground/10 border-2 border-primary-foreground/30 rounded-full flex items-center justify-center">
               <User className="w-10 h-10 text-white" />
            </div>
          </div>

          <div className="bg-card p-6">
            <form method="POST" onSubmit={handleLogin} className="flex flex-col gap-4">
              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="inputEmail" className="text-muted-foreground">Usuário</Label>
                <Input type="text" id="inputEmail" name="login" autoComplete="username"
                  className="bg-background border-border focus:border-primary border-2 h-12 rounded-lg" placeholder="Digite seu usuário" required />
              </div>

              <div className="grid w-full items-center gap-1.5">
                <Label htmlFor="inputPassword" className="text-muted-foreground">Senha</Label>
                <Input type="password" id="inputPassword" name="senha" autoComplete="current-password"
                  className="bg-background border-border focus:border-primary border-2 h-12 rounded-lg" placeholder="Digite sua senha" required />
              </div>

              <Button type="submit" size="lg" className="w-full mt-4 h-12 rounded-full text-base">
                Acessar
              </Button>
            </form>

            <div className="mt-4 text-center">
              <Link href="https://glpi.unimedpinda.com.br"
                 target="_blank" rel="noopener noreferrer"
                className="text-sm text-primary hover:underline font-medium">
                Esqueceu a senha?
              </Link>
            </div>
          </div>
        </div>
      </main>

      <footer className="text-white text-sm py-4 text-center bg-badge-background/80">
        <p>&copy; 2025 Tecnologia da Informação Unimed - Pindamonhangaba |{' '}
          <a href="#" className="hover:underline">Política de Privacidade</a>
        </p>
      </footer>
    </div>
  );
}
