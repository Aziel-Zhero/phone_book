
'use client';

import * as React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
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
import { Textarea } from '@/components/ui/textarea';
import { BookUser } from 'lucide-react';

export default function CreateUserPage() {

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <BookUser className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Cadastro na Agenda</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-xl">Criar Novo Usuário</CardTitle>
        </CardHeader>
        <CardContent>
          <form>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="nome">Usuário</Label>
                <Input id="nome" name="nome" required />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="setor">Setor</Label>
                <Select name="setor" required>
                  <SelectTrigger id="setor">
                    <SelectValue placeholder="Selecione o setor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Sede">Sede</SelectItem>
                    <SelectItem value="Hospital">Hospital</SelectItem>
                    <SelectItem value="Telefones Diversos">Telefones Diversos</SelectItem>
                    <SelectItem value="Clínica">Clínica</SelectItem>
                    <SelectItem value="Unimeds">Unimeds</SelectItem>
                    <SelectItem value="Cooperado">Cooperado</SelectItem>
                    <SelectItem value="Ramais Diversos">Ramais Diversos</SelectItem>
                    <SelectItem value="Outros Médicos">Outros Médicos</SelectItem>
                     <SelectItem value="Tecnologia da Informação">Tecnologia da Informação</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="ramal1">Ramal 1</Label>
                <Input id="ramal1" name="ramal1" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="ramal2">Ramal 2</Label>
                <Input id="ramal2" name="ramal2" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="ramal3">Ramal 3</Label>
                <Input id="ramal3" name="ramal3" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="telefone1">Telefone 1</Label>
                <Input id="telefone1" name="telefone1" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefone2">Telefone 2</Label>
                <Input id="telefone2" name="telefone2" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="celular">Celular</Label>
                <Input id="celular" name="celular" />
              </div>

              <div className="md:col-span-2 space-y-2">
                <Label htmlFor="observacao">Observação</Label>
                <Textarea id="observacao" name="observacao" rows={4} />
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <Button type="submit">Cadastrar</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
