
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs';
import {
  Settings,
  Database,
  CheckCircle,
  AlertCircle,
  Palette,
  CalendarDays,
  Sparkles,
  Swords,
  Undo2,
  Share2,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Badge } from '@/components/ui/badge';
import type { Theme } from '@/contexts/ThemeContext';
import ReactFlow, { Background, Controls, type Node, type Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import FlowNode from '@/components/flow-node';

const seasonalThemes: { name: string; icon: React.ReactNode; rule: string, theme: Theme }[] = [
    { name: "Ano Novo", icon: "🎆", rule: "Janeiro (1 a 31)", theme: "anonovo" },
    { name: "Carnaval", icon: "🎭", rule: "Fevereiro (1 a 28/29)", theme: "carnaval" },
    { name: "Páscoa", icon: "🐰", rule: "Abril (1 a 30)", theme: "pascoa" },
    { name: "Independência", icon: <Swords className="h-4 w-4 inline-block" />, rule: "Setembro (1 a 30)", theme: "independencia" },
    { name: "Halloween", icon: "🎃", rule: "Outubro (1 a 31)", theme: "halloween" },
    { name: "Natal", icon: "🎄", rule: "Dezembro (1 a 31)", theme: "natal" },
];

const seasonThemes: { name: string; icon: React.ReactNode; rule: string, theme: Theme }[] = [
    { name: "Outono", icon: "🍂", rule: "Março (1 a 5)", theme: "outono" },
    { name: "Inverno", icon: "❄️", rule: "Junho (1 a 5)", theme: "inverno" },
    { name: "Primavera", icon: "🌸", rule: "Setembro (1 a 5)", theme: "primavera" },
    { name: "Verão", icon: "☀️", rule: "Dezembro (1 a 5)", theme: "verao" },
];

const initialNodes: Node[] = [
  { id: 'users', type: 'flow', data: { label: 'Tipos de Usuário', description: 'Categorias de acesso' }, position: { x: 300, y: 50 } },
  { id: 'ti', type: 'flow', data: { label: 'TI', description: 'Acesso total' }, position: { x: 0, y: 250 } },
  { id: 'medicos', type: 'flow', data: { label: 'Médicos', description: 'Acesso a prontuários' }, position: { x: 300, y: 450 } },
  { id: 'setores', type: 'flow', data: { label: 'Usuários/Setores', description: 'Acesso limitado' }, position: { x: 600, y: 250 } },
  { id: 'groups', type: 'flow', data: { label: 'Grupos', description: 'Conjunto de permissões' }, position: { x: 1100, y: 50 } },
  { id: 'groupA', type: 'flow', data: { label: 'Grupo A', description: 'Administradores' }, position: { x: 1100, y: 250 } },
  { id: 'permissions', type: 'flow', data: { label: 'Permissões de Menu', description: 'Telas acessíveis' }, position: { x: 1700, y: 50 } },
  { id: 'menuInicio', type: 'flow', data: { label: 'Início', description: 'Tela principal' }, position: { x: 1700, y: 250 } },
  { id: 'menuTI', type: 'flow', data: { label: 'Tecnologia da Informação', description: 'Acesso à TI' }, position: { x: 1700, y: 450 } },
];

const initialEdges: Edge[] = [
  { id: 'e-users-ti', source: 'users', target: 'ti', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } },
  { id: 'e-users-medicos', source: 'users', target: 'medicos', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } },
  { id: 'e-users-setores', source: 'users', target: 'setores', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } },
  { id: 'e-ti-groupA', source: 'ti', target: 'groupA', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--secondary))' } },
  { id: 'e-groups-groupA', source: 'groups', target: 'groupA', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } },
  { id: 'e-groupA-permissions', source: 'groupA', target: 'permissions', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--secondary))' } },
  { id: 'e-permissions-menuInicio', source: 'permissions', target: 'menuInicio', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } },
  { id: 'e-permissions-menuTI', source: 'permissions', target: 'menuTI', animated: true, style: { strokeWidth: 2, stroke: 'hsl(var(--primary))' } },
];

const nodeTypes = {
  flow: FlowNode,
};

const ReactFlowWrapper = ({ children }: { children: React.ReactNode }) => {
  return <div className="w-full h-[500px] p-4 border rounded-md bg-muted/20 relative">{children}</div>;
};

export default function SettingsPage() {
  const [isConnected, setIsConnected] = React.useState(true); // Mock status
  const { themeName, applyTempTheme, resetTheme } = useTheme();
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Configurações</h1>
      </div>

      {isClient && (
        <Tabs defaultValue="flow">
          <TabsList className="mb-6 grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="db">
              <Database className="mr-2 h-4 w-4" />
              DB
            </TabsTrigger>
            <TabsTrigger value="theme">
              <Palette className="mr-2 h-4 w-4" />
              Tema
            </TabsTrigger>
            <TabsTrigger value="flow">
              <Share2 className="mr-2 h-4 w-4" />
              Fluxo de Dados
            </TabsTrigger>
          </TabsList>

          <TabsContent value="db">
            <Card>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Database className="h-6 w-6 text-primary" />
                  <div>
                    <CardTitle className="text-xl">
                      Painel do Banco de Dados
                    </CardTitle>
                    <CardDescription>
                      Visualize o status e gerencie a conexão com o banco de
                      dados.
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
                  <span className="font-medium">Status da Conexão:</span>
                  <div className="flex items-center gap-2">
                    {isConnected ? (
                      <>
                        <CheckCircle className="h-5 w-5 text-green-500" />
                        <span className="font-semibold text-green-500">
                          Conectado
                        </span>
                      </>
                    ) : (
                      <>
                        <AlertCircle className="h-5 w-5 text-red-500" />
                        <span className="font-semibold text-red-500">
                          Desconectado
                        </span>
                      </>
                    )}
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-medium text-lg">Informações da Conexão</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="db">Banco de Dados</Label>
                      <Input id="db" defaultValue="unimed_agenda" readOnly />
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="theme">
            <Card>
              <CardHeader>
                  <div className="flex items-center gap-3">
                      <Palette className="h-6 w-6 text-primary" />
                      <div>
                          <CardTitle className="text-xl">Temas Sazonais</CardTitle>
                          <CardDescription>
                           O sistema muda de aparência automaticamente em datas especiais.
                          </CardDescription>
                      </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6">
                 <div className="flex flex-wrap items-center gap-4 rounded-lg border bg-card p-4">
                  <span className="font-medium">Tema Automático:</span>
                   <div className="flex items-center gap-2">
                      <Sparkles className="h-5 w-5 text-primary" />
                      <Badge variant="default" className="text-sm">{themeName}</Badge>
                  </div>
                   <Button variant="outline" size="sm" onClick={resetTheme} className="ml-auto">
                      <Undo2 className="mr-2 h-4 w-4" />
                      Restaurar Tema
                  </Button>
                </div>

                 <div>
                   <h3 className="text-lg font-medium mb-4 flex items-center gap-2"><CalendarDays className="h-5 w-5" /> Datas Comemorativas (mês inteiro)</h3>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {seasonalThemes.map(item => (
                          <div key={item.name} className="p-4 border rounded-md bg-muted/50 flex flex-col justify-between">
                              <div>
                                  <p className="font-semibold text-base mb-1">{item.icon} {item.name}</p>
                                  <p className="text-xs text-muted-foreground mb-3">{item.rule}</p>
                              </div>
                              <Button variant="secondary" size="sm" onClick={() => applyTempTheme(item.theme)}>Testar Tema</Button>
                          </div>
                      ))}
                   </div>
                 </div>
                  <div>
                   <h3 className="text-lg font-medium mb-4 flex items-center gap-2"><CalendarDays className="h-5 w-5" /> Estações do Ano (primeiros 5 dias)</h3>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {seasonThemes.map(item => (
                          <div key={item.name} className="p-4 border rounded-md bg-muted/50 flex flex-col justify-between">
                             <div>
                              <p className="font-semibold text-base mb-1">{item.icon} {item.name}</p>
                              <p className="text-sm text-muted-foreground mb-3">{item.rule}</p>
                             </div>
                             <Button variant="secondary" size="sm" onClick={() => applyTempTheme(item.theme)}>Testar Tema</Button>
                          </div>
                      ))}
                   </div>
                 </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="flow">
            <Card>
              <CardHeader className="space-y-1">
                <CardTitle>Fluxo de Dados</CardTitle>
                <CardDescription>
                  Visualização de como os tipos de usuário, grupos e permissões se conectam.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mt-6 border-t pt-6">
                 {isClient && (
                    <ReactFlowWrapper>
                        <ReactFlow
                          nodes={initialNodes}
                          edges={initialEdges}
                          nodeTypes={nodeTypes}
                          defaultViewport={{ x: 850, y: 250, zoom: 0.7 }}
                          className="bg-background"
                          proOptions={{ hideAttribution: true }}
                          nodesDraggable={true}
                          panOnDrag={true}
                        >
                          <Background />
                          <Controls showInteractive={false} />
                        </ReactFlow>
                    </ReactFlowWrapper>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
