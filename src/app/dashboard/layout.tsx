
'use client';

import * as React from 'react';
import {
  LogOut,
  ChevronDown,
  User,
  KeyRound,
  UserPlus,
  Settings,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from "@/lib/utils";

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

function Sidebar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  const menuItems = [
    { href: '/dashboard', label: 'Início' },
    { href: '/dashboard/ti', label: 'Tecnologia da Informação' },
    { href: '#', label: 'Hospital' },
    { href: '#', label: 'Sede' },
    { href: '#', label: 'Unimeds' },
    { href: '#', label: 'Corporativos' },
    { href: '#', label: 'Outros Setores' },
    { href: '#', label: 'Médicos Cooperados' },
    { href: '#', label: 'Outros Médicos' },
    { href: '#', label: 'Funcionários' },
    { href: '#', label: 'Ex-funcionários' },
    { href: '#', label: 'Personalizado' },
  ];

  return (
    <nav className="w-64 flex-shrink-0 bg-primary text-primary-foreground">
      <div className="p-4">
         <div className="flex items-center gap-2 mb-4">
          {/* Title removed as requested */}
        </div>
        <ul className="space-y-2">
          {menuItems.map((item, index) => (
            <li key={`${item.href}-${item.label}-${index}`}>
              <Link
                href={item.href}
                className={cn(
                  'flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors',
                  isActive(item.href) && item.href !== '#'
                    ? 'bg-accent/20 text-white'
                    : 'hover:bg-accent/10 hover:text-white/90'
                )}
              >
                <span>{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}


function Header() {
  const router = useRouter();

  const handleLogout = () => {
    router.push('/login');
  };

  return (
    <header className="bg-primary text-primary-foreground shadow-md">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-8 w-8"><rect width="256" height="256" fill="none"/><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-40-88a40,40,0,0,1,74.58-20.44l-54.14,54.14A39.85,39.85,0,0,1,88,128Zm40,40a40,40,0,0,1-74.58,20.44l54.14-54.14A39.85,39.85,0,0,1,168,128Z" fill="currentColor"/></svg>
          <h1 className="text-xl font-bold">
            Unimed Contacts
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="flex items-center gap-2 focus:ring-0">
                <Avatar className="h-9 w-9">
                  <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                  <AvatarFallback>U</AvatarFallback>
                </Avatar>
                <span className="hidden sm:inline">Nome do Usuário</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuLabel>Minha Conta</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                <span>Perfil</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <KeyRound className="mr-2 h-4 w-4" />
                <span>Alterar Senha</span>
              </DropdownMenuItem>
               <DropdownMenuItem>
                <UserPlus className="mr-2 h-4 w-4" />
                <span>Criar usuário</span>
              </DropdownMenuItem>
              <DropdownMenuItem asChild>
                <Link href="/dashboard/user-settings">
                  <Wrench className="mr-2 h-4 w-4" />
                  <span>Alterar Setor / Usuário</span>
                </Link>
              </DropdownMenuItem>
               <DropdownMenuItem>
                <Settings className="mr-2 h-4 w-4" />
                <span>Configurações</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                <span>Sair</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  );
}


export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <Header />
      <div className="flex flex-1">
        <Sidebar />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6 bg-muted/30">
          {children}
        </main>
      </div>
    </div>
  );
}
