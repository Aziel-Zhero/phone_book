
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
  SlidersHorizontal,
  CalendarDays,
  Sparkles,
} from 'lucide-react';
import { useTheme } from '@/contexts/ThemeContext';
import { Badge } from '@/components/ui/badge';

const seasonalThemes = [
    { name: "Ano Novo", icon: "🎆", rule: "Janeiro (1 a 31)" },
    { name: "Carnaval", icon: "🎭", rule: "Fevereiro (1 a 28/29)" },
    { name: "Páscoa", icon: "🐰", rule: "Abril (1 a 30)" },
    { name: "Independência", icon: "🇧🇷", rule: "Setembro (1 a 30)" },
    { name: "Halloween", icon: "🎃", rule: "Outubro (1 a 31)" },
    { name: "Natal", icon: "🎄", rule: "Dezembro (1 a 31)" },
];

const seasonThemes = [
    { name: "Outono", icon: "🍂", rule: "Março (1 a 5)" },
    { name: "Inverno", icon: "❄️", rule: "Junho (1 a 5)" },
    { name: "Primavera", icon: "🌸", rule: "Setembro (1 a 5)" },
    { name: "Verão", icon: "☀️", rule: "Dezembro (1 a 5)" },
]


export default function SettingsPage() {
  const [isConnected, setIsConnected] = React.useState(true); // Mock status
  const { theme, themeName } = useTheme();

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Configurações</h1>
      </div>

      <Tabs defaultValue="theme">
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
            <SlidersHorizontal className="mr-2 h-4 w-4" />
            Ajustes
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
               <div className="flex items-center gap-4 rounded-lg border bg-card p-4">
                <span className="font-medium">Tema Ativo:</span>
                 <div className="flex items-center gap-2">
                    <Sparkles className="h-5 w-5 text-primary" />
                    <Badge variant="default" className="text-sm">{themeName}</Badge>
                </div>
              </div>

               <div>
                 <h3 className="text-lg font-medium mb-4 flex items-center gap-2"><CalendarDays className="h-5 w-5" /> Datas Comemorativas (mês inteiro)</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {seasonalThemes.map(item => (
                        <div key={item.name} className="p-3 border rounded-md bg-muted/50">
                            <p className="font-semibold">{item.icon} {item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.rule}</p>
                        </div>
                    ))}
                 </div>
               </div>
                <div>
                 <h3 className="text-lg font-medium mb-4 flex items-center gap-2"><CalendarDays className="h-5 w-5" /> Estações do Ano (primeiros 5 dias)</h3>
                 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {seasonThemes.map(item => (
                        <div key={item.name} className="p-3 border rounded-md bg-muted/50">
                            <p className="font-semibold">{item.icon} {item.name}</p>
                            <p className="text-sm text-muted-foreground">{item.rule}</p>
                        </div>
                    ))}
                 </div>
               </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="adjustments">
          <Card>
            <CardHeader>
              <CardTitle>Ajustes Gerais</CardTitle>
              <CardDescription>
                Outras configurações do sistema.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Em breve...</p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
