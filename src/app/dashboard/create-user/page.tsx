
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
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { BookUser } from 'lucide-react';
import type { CheckedState } from '@radix-ui/react-checkbox';

export default function CreateUserPage() {
  const [isMedico, setIsMedico] = React.useState(false);
  const [crm, setCrm] = React.useState('');
  const [generatedPassword, setGeneratedPassword] = React.useState('');

  const handleGerarSenha = () => {
    const prefixo = 'Uni';
    const numeros = Math.floor(100 + Math.random() * 900);
    const caracteresEspeciais = ['@', '#', '$', '%', '&', '*', '!', '?'];
    const caracterAleatorio =
      caracteresEspeciais[
        Math.floor(Math.random() * caracteresEspeciais.length)
      ];
    const senhaGerada = prefixo + numeros + caracterAleatorio;
    setGeneratedPassword(senhaGerada);
  };

  const handleCheckboxChange = (checked: CheckedState) => {
    const isChecked = checked === true;
    setIsMedico(isChecked);
    if (!isChecked) {
      setCrm('');
    }
  };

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
                <Label htmlFor="nome">Nome</Label>
                <Input id="nome" name="nome" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="sobrenome">Sobrenome</Label>
                <Input id="sobrenome" name="sobrenome" required />
              </div>

              <div className="space-y-2">
                <Label htmlFor="setor">Setor</Label>
                <Select name="setor" required>
                  <SelectTrigger id="setor">
                    <SelectValue placeholder="Selecione o setor" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Sede</SelectItem>
                    <SelectItem value="2">Hospital</SelectItem>
                    <SelectItem value="3">Telefones Diversos</SelectItem>
                    <SelectItem value="4">Clínica</SelectItem>
                    <SelectItem value="5">Unimeds</SelectItem>
                    <SelectItem value="6">Cooperado</SelectItem>
                    <SelectItem value="8">Ramais Diversos</SelectItem>
                    <SelectItem value="9">Outros Médicos</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tipo">Tipo</Label>
                <Select name="tipo" required>
                  <SelectTrigger id="tipo">
                    <SelectValue placeholder="Selecione o tipo" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">Médico</SelectItem>
                    <SelectItem value="2">Funcionário</SelectItem>
                    <SelectItem value="3">Tecnologia</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center sm:space-x-8 space-y-4 sm:space-y-0">
                 <div className="flex items-center gap-3">
                    <Checkbox
                        id="isMedico"
                        checked={isMedico}
                        onCheckedChange={handleCheckboxChange}
                    />
                    <Label htmlFor="isMedico" className="font-medium text-muted-foreground whitespace-nowrap">
                        É Médico?
                    </Label>
                 </div>
                 <div className="w-full space-y-2">
                    <Label htmlFor="crm">CRM</Label>
                    <Input
                        id="crm"
                        name="crm"
                        value={crm}
                        onChange={(e) => setCrm(e.target.value)}
                        disabled={!isMedico}
                        placeholder={isMedico ? "Digite o CRM" : "Não aplicável"}
                        required={isMedico}
                    />
                 </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="tel1">Telefone 1</Label>
                <Input id="tel1" name="tel1" required />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tel2">Telefone 2</Label>
                <Input id="tel2" name="tel2" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tel3">Telefone Corporativo</Label>
                <Input id="tel3" name="tel3" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="tel4">Ramal 1</Label>
                <Input id="tel4" name="tel4" />
              </div>
               <div className="space-y-2">
                <Label htmlFor="tel5">Ramal 2</Label>
                <Input id="tel5" name="tel5" />
              </div>

              <div className="flex items-end gap-4 flex-wrap">
                 <Button type="button" variant="secondary" onClick={handleGerarSenha}>
                    Gerar Senha
                 </Button>
                <div className="flex-1 min-w-[150px] space-y-2">
                    <Label htmlFor="senha">Senha</Label>
                    <Input
                        id="senha"
                        name="senha"
                        value={generatedPassword}
                        readOnly
                    />
                </div>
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
