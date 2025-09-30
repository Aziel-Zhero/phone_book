
'use client';

import * as React from 'react';
import {
  Home,
  Users,
  LogOut,
  List,
  Laptop,
  Building,
  Briefcase,
  LayoutGrid,
  Stethoscope,
  UserPlus,
  UserMinus,
  Settings,
  Building2,
  ChevronDown,
  User,
  KeyRound,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
  SidebarInset,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';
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

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    router.push('/login');
  };

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <div className="min-h-screen w-full bg-background">
      <SidebarProvider>
        <div className="flex">
          <Sidebar>
            <SidebarContent className="p-2">
              <SidebarMenu>
                <SidebarMenuItem>
                  <Link href="/dashboard" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard')}>
                      <a>
                        <Home />
                        <span>Início</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                
                <SidebarMenuItem>
                  <Link href="/dashboard/ti" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/ti')}>
                      <a>
                        <Laptop />
                        <span>Tecnologia da Informação</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/hospital" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/hospital')}>
                      <a>
                        <Building />
                        <span>Hospital</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/sede" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/sede')}>
                      <a>
                        <Building2 />
                        <span>Sede</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/unimeds" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/unimeds')}>
                      <a>
                        <Building />
                        <span>Unimeds</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                
                <SidebarMenuItem>
                  <Link href="/dashboard/corporativo" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/corporativo')}>
                      <a>
                        <Briefcase />
                        <span>Corporativos</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
                
                <SidebarMenuItem>
                  <Link href="/dashboard/outros-setores" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/outros-setores')}>
                      <a>
                        <LayoutGrid />
                        <span>Outros Setores</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/medicos-cooperados" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/medicos-cooperados')}>
                      <a>
                        <Stethoscope />
                        <span>Médicos Cooperados</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/outros-medicos" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/outros-medicos')}>
                      <a>
                        <UserPlus />
                        <span>Outros Médicos</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/funcionarios" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/funcionarios')}>
                      <a>
                        <Users />
                        <span>Funcionários</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/ex-funcionarios" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/ex-funcionarios')}>
                      <a>
                        <UserMinus />
                        <span>Ex-funcionários</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>

                <SidebarMenuItem>
                  <Link href="/dashboard/personalizado" passHref legacyBehavior>
                    <SidebarMenuButton asChild isActive={isActive('/dashboard/personalizado')}>
                      <a>
                        <Settings />
                        <span>Personalizado</span>
                      </a>
                    </SidebarMenuButton>
                  </Link>
                </SidebarMenuItem>
              </SidebarMenu>
            </SidebarContent>
          </Sidebar>
          <div className="flex flex-1 flex-col">
            <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:px-6">
              <SidebarTrigger className="md:hidden" />
              <div className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary"><rect width="256" height="256" fill="none"/><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-40-88a40,40,0,0,1,74.58-20.44l-54.14,54.14A39.85,39.85,0,0,1,88,128Zm40,40a40,40,0,0,1-74.58,20.44l54.14-54.14A39.85,39.85,0,0,1,168,128Z" fill="currentColor"/></svg>
                <h1 className="text-lg font-bold text-primary">
                  Unimed Contacts
                </h1>
              </div>
              <div className="ml-auto flex items-center gap-4">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="flex items-center gap-2">
                      <Avatar className="h-8 w-8">
                        <AvatarImage src="https://picsum.photos/seed/user/100/100" />
                        <AvatarFallback>U</AvatarFallback>
                      </Avatar>
                      <span>Nome</span>
                      <ChevronDown className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end">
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
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleLogout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Sair</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>
            <main className="flex-1 overflow-auto p-4 lg:p-6">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}
