
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Wrench } from 'lucide-react';

export default function UserSettingsPage() {
  const [showResults, setShowResults] = React.useState(false);
  const [searchValue, setSearchValue] = React.useState('');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchValue) {
      setShowResults(true);
    }
  };

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <Wrench className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Alterar Ramal e Setor do Usuário</h1>
      </div>

      <div className="space-y-8">
        <Card>
          <CardHeader>
            <CardTitle className="text-xl">Buscar Usuário</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSearch}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <Label htmlFor="busca">Buscar por Nome ou Registro</Label>
                  <Input
                    id="busca"
                    name="busca"
                    placeholder="Nome ou Registro"
                    value={searchValue}
                    onChange={(e) => setSearchValue(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <Button type="submit">Buscar</Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {showResults && (
          <Card>
            <CardHeader>
              <CardTitle className="text-xl">Resultado da Busca</CardTitle>
            </CardHeader>
            <CardContent>
              <form>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <Label htmlFor="nome">Nome</Label>
                    <Input id="nome" name="nome" value="João da Silva" readOnly />
                  </div>
                  <div>
                    <Label htmlFor="setor">Setor</Label>
                    <Select name="setor" defaultValue="3">
                      <SelectTrigger id="setor">
                        <SelectValue placeholder="Selecione o setor" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="1">Sede</SelectItem>
                        <SelectItem value="2">Hospital</SelectItem>
                        <SelectItem value="3">Clínica</SelectItem>
                        <SelectItem value="4">Unimed</SelectItem>
                        <SelectItem value="5">Cooperado</SelectItem>
                        <SelectItem value="6">Diversos</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label htmlFor="ramal">Ramal</Label>
                    <Input id="ramal" name="ramal" defaultValue="1234" />
                  </div>
                </div>
                <div className="mt-4 flex justify-end">
                  <Button>Salvar Alterações</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
