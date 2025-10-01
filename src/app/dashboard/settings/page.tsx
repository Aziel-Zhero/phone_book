
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardFooter,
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
} from 'lucide-react';

export default function SettingsPage() {
  const [isConnected, setIsConnected] = React.useState(true); // Mock status

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <Settings className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Configurações</h1>
      </div>

      <Tabs defaultValue="db">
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
                    <Label htmlFor="host">Host</Label>
                    <Input id="host" defaultValue="localhost" readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="port">Porta</Label>
                    <Input id="port" defaultValue="5432" readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="user">Usuário</Label>
                    <Input id="user" defaultValue="admin" readOnly />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="db">Banco de Dados</Label>
                    <Input id="db" defaultValue="unimed_agenda" readOnly />
                  </div>
                </div>
              </div>
            </CardContent>
            <CardFooter className="border-t pt-6 flex justify-end gap-2">
              <Button variant="outline">Testar Conexão</Button>
              <Button>Salvar Alterações</Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="theme">
          <Card>
            <CardHeader>
              <CardTitle>Configurações de Tema</CardTitle>
              <CardDescription>
                Personalize a aparência do sistema.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p>Em breve...</p>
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
