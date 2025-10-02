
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
  Wrench,
  CalendarDays,
  Sparkles,
  Swords,
  Undo2,
  Users,
  Group,
  MenuSquare,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Badge } from '@/components/ui/badge';
import type { Theme } from '@/contexts/ThemeContext';

import ReactFlow, { Background, useNodesState, useEdgesState, addEdge, MiniMap, Controls, Node, Edge, Connection } from 'reactflow';
import 'reactflow/dist/style.css';
import DndProvider from '@/components/dnd-provider';
import DraggableItem from '@/components/draggable-item';


const nodeTypes = {
  // custom nodes here
};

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

let id = 0;
const getId = () => `dndnode_${id++}`;

const userTypes = ["TI", "Telefonista", "Médicos", "Usuários/Setores"];
const userGroups = ["Grupo A", "Grupo B", "Grupo C"];
const menuPermissions = ["Início", "Tecnologia da Informação", "Hospital", "Sede", "Outros"];

export default function SettingsPage() {
  const [isConnected, setIsConnected] = React.useState(true); // Mock status
  const { themeName, applyTempTheme, resetTheme } = useTheme();
  const [isClient, setIsClient] = React.useState(false);

  React.useEffect(() => {
    setIsClient(true);
  }, []);

  const reactFlowWrapper = React.useRef<HTMLDivElement>(null);
  const [nodes, setNodes, onNodesChange] = useNodesState([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState([]);
  
  const onConnect = React.useCallback((params: Edge | Connection) => setEdges((eds) => addEdge(params, eds)), [setEdges]);

  const onDragOver = React.useCallback((event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
  }, []);

  const onDrop = React.useCallback(
    (event: React.DragEvent) => {
      event.preventDefault();

      if (!reactFlowWrapper.current) {
        return;
      }
      
      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const type = event.dataTransfer.getData('application/reactflow');
      const label = event.dataTransfer.getData('application/label');

      // check if the dropped element is valid
      if (typeof type === 'undefined' || !type) {
        return;
      }
      
      const position = {
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      };

      const newNode: Node = {
        id: getId(),
        type: 'default',
        position,
        data: { label: `${label}` },
        style: { 
            background: 'hsl(var(--primary))', 
            color: 'hsl(var(--primary-foreground))',
            border: '1px solid hsl(var(--border))'
        }
      };

      setNodes((nds) => nds.concat(newNode));
    },
    [setNodes]
  );


  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Configurações</h1>
      </div>

      {isClient && (
        <Tabs defaultValue="adjustments">
          <TabsList className="mb-6 grid w-full grid-cols-3 max-w-md">
            <TabsTrigger value="db">
              <Database className="mr-2 h-4 w-4" />
              DB
            </TabsTrigger>
            <TabsTrigger value="theme">
              <Palette className="mr-2 h-4 w-4" />
              Tema
            </TabsTrigger>
            <TabsTrigger value="adjustments">
              <Wrench className="mr-2 h-4 w-4" />
              Ajuste de Fluxo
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

          <TabsContent value="adjustments">
            <DndProvider>
              <Card>
                <CardHeader>
                  <CardTitle>Ajuste de Fluxo</CardTitle>
                  <CardDescription>
                    Arraste os itens para o editor de fluxo para montar as permissões de acesso.
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base"><Users className="h-5 w-5" /> Tipos de Usuário</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                         {userTypes.map(type => <DraggableItem key={type} label={type} type='userType' />)}
                      </CardContent>
                    </Card>
                    
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base"><Group className="h-5 w-5" /> Grupos</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                          {userGroups.map(group => <DraggableItem key={group} label={group} type='userGroup' />)}
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2 text-base"><MenuSquare className="h-5 w-5" /> Permissões de Menu</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-2">
                         {menuPermissions.map(permission => <DraggableItem key={permission} label={permission} type='menuPermission' />)}
                      </CardContent>
                    </Card>

                  </div>
                  <div className="mt-6 border-t pt-6">
                    <h3 className="text-lg font-medium mb-4">Editor de Fluxo</h3>
                    <div className="p-4 border rounded-md min-h-[500px] bg-muted/20 relative" ref={reactFlowWrapper}>
                      <ReactFlow
                        nodes={nodes}
                        edges={edges}
                        onNodesChange={onNodesChange}
                        onEdgesChange={onEdgesChange}
                        onConnect={onConnect}
                        onDragOver={onDragOver}
                        onDrop={onDrop}
                        nodeTypes={nodeTypes}
                        fitView
                        className="bg-background"
                        proOptions={{ hideAttribution: true }}
                      >
                        <Background />
                        <Controls />
                        <MiniMap />
                      </ReactFlow>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </DndProvider>
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
