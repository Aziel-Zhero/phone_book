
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

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    // Adicionar lógica de logout aqui
    router.push('/login');
  };

  const isActive = (path: string) => {
    return pathname === path;
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2 pl-3">
             <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6 text-primary"><rect width="256" height="256" fill="none"/><path d="M128,24a104,104,0,1,0,104,104A104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm-40-88a40,40,0,0,1,74.58-20.44l-54.14,54.14A39.85,39.85,0,0,1,88,128Zm40,40a40,40,0,0,1-74.58,20.44l54.14-54.14A39.85,39.85,0,0,1,168,128Z" fill="currentColor"/></svg>
            <h2 className="text-lg font-bold text-primary group-data-[collapsible=icon]:hidden">
              Unimed Contacts
            </h2>
          </div>
        </SidebarHeader>
        <SidebarContent>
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
        <SidebarFooter>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton onClick={handleLogout}>
                <LogOut />
                <span>Sair</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="flex h-14 items-center gap-4 border-b bg-background px-4 lg:h-[60px] lg:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="w-full flex-1">
                {/* Pode adicionar um breadcrumb ou título da página aqui */}
            </div>
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 lg:gap-6 lg:p-6">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
