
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
  LayoutDashboard,
  Info,
  FileText,
  FilePen,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { cn } from "@/lib/utils";
import Image from 'next/image';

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
import { useTheme } from '@/hooks/useTheme';
import { themeDisplayNames } from '@/lib/theme-manager';

function Sidebar() {
  const pathname = usePathname();
  const isActive = (path: string) => pathname === path;

  const menuItems = [
    { href: '/dashboard', label: 'Início' },
    { href: '/dashboard/ti', label: 'Tecnologia da Informação' },
    { href: '/dashboard/hospital', label: 'Hospital' },
    { href: '/dashboard/sede', label: 'Sede' },
    { href: '/dashboard/unimeds', label: 'Unimeds' },
    { href: '/dashboard/corporativos', label: 'Corporativos' },
    { href: '/dashboard/outros-setores', label: 'Outros Setores' },
    { href: '/dashboard/medicos-cooperados', label: 'Médicos Cooperados' },
    { href: '/dashboard/outros-medicos', label: 'Outros Médicos' },
    { href: '/dashboard/funcionarios', label: 'Funcionários' },
    { href: '/dashboard/ex-funcionarios', label: 'Ex-funcionários' },
    { href: '/dashboard/personalizado', label: 'Personalizado' },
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
                    ? 'bg-accent/20 text-primary-foreground'
                    : 'hover:bg-accent/10 hover:text-primary-foreground/90'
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
  const { theme } = useTheme();
  const [isClient, setIsClient] = React.useState(false);

  const currentThemeInfo = themeDisplayNames[theme];
  const themePhrase = currentThemeInfo ? currentThemeInfo.phrase : '';

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const handleLogout = () => {
    router.push('/');
  };

  return (
    <header className="bg-primary text-primary-foreground border-b border-black/20">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/dashboard">
            <Image src="/logocoop.png" alt="Unimed Logo" width={150} height={40} priority />
          </Link>
        </div>
        <div className="hidden md:flex flex-1 justify-center">
            {isClient && themePhrase && (
                <span className="text-sm font-medium text-primary-foreground/90">
                {themePhrase}
                </span>
            )}
        </div>
        <div className="flex items-center gap-4">
          {isClient && (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" className="flex items-center gap-2 focus-visible:ring-0 focus-visible:ring-offset-0 hover:bg-primary/80">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="https://picsum.photos/seed/avatar/100/100" alt="Avatar do usuário" />
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                  <span className="hidden sm:inline">Nome do Usuário</span>
                  <ChevronDown className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <div className="px-2 py-1.5">
                  <p className="text-sm font-semibold">Tecnologia da Informação</p>
                  <p className="text-xs text-muted-foreground">Administradores</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild>
                   <Link href="/dashboard/profile">
                    <User className="mr-2 h-4 w-4" />
                    <span>Perfil</span>
                   </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                   <Link href="/dashboard/stats">
                    <LayoutDashboard className="mr-2 h-4 w-4" />
                    <span>Dashboard</span>
                   </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/change-password">
                    <KeyRound className="mr-2 h-4 w-4" />
                    <span>Alterar Senha</span>
                  </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                   <Link href="/dashboard/create-user">
                    <UserPlus className="mr-2 h-4 w-4" />
                    <span>Criar usuário</span>
                   </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/user-settings">
                    <Wrench className="mr-2 h-4 w-4" />
                    <span>Alterar Setor / Usuário</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                  <Link href="/dashboard/forms">
                    <FilePen className="mr-2 h-4 w-4" />
                    <span>Formulários</span>
                  </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                  <Link href="/dashboard/settings">
                    <Settings className="mr-2 h-4 w-4" />
                    <span>Configurações</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem asChild>
                   <Link href="/dashboard/terms">
                    <FileText className="mr-2 h-4 w-4" />
                    <span>Termos</span>
                   </Link>
                </DropdownMenuItem>
                 <DropdownMenuItem asChild>
                  <Link href="/dashboard/about">
                    <Info className="mr-2 h-4 w-4" />
                    <span>Sobre</span>
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={handleLogout}>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Sair</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          )}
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
