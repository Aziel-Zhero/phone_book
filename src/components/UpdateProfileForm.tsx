
'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { contacts, type Contact } from '@/lib/contacts-data';
import { useFormStore } from '@/hooks/useFormStore';

const MAX_RAMAIS = 3;
const MAX_TELEFONES = 2;

export function UpdateProfileForm() {
  const { toast } = useToast();
  const [isLoading, setIsLoading] = React.useState(false);
  const router = useRouter();
  const { setLastUpdateTimestamp } = useFormStore();

  const [selectedSector, setSelectedSector] = React.useState<string>('');
  const [availableNames, setAvailableNames] = React.useState<string[]>([]);
  const [selectedContact, setSelectedContact] = React.useState<Contact | null>(null);

  const [ramais, setRamais] = React.useState<string[]>(Array(MAX_RAMAIS).fill(''));
  const [telefones, setTelefones] = React.useState<string[]>(Array(MAX_TELEFONES).fill(''));
  const [celular, setCelular] = React.useState('');
  const [observacoes, setObservacoes] = React.useState('');


  const uniqueSectors = React.useMemo(() => {
    const sectors = new Set(contacts.map(c => c.setor));
    return Array.from(sectors).sort();
  }, []);

  const handleSectorChange = (sector: string) => {
    setSelectedSector(sector);
    setSelectedContact(null);
    setRamais(Array(MAX_RAMAIS).fill(''));
    setTelefones(Array(MAX_TELEFONES).fill(''));
    setCelular('');
    setObservacoes('');
    const names = contacts.filter(c => c.setor === sector).map(c => c.nome);
    setAvailableNames(names);
  };

  const handleNameChange = (name: string) => {
    const contact = contacts.find(c => c.nome === name && c.setor === selectedSector) || null;
    setSelectedContact(contact);

    if (contact) {
      const newRamais = [contact.ramal1 || '', contact.ramal2 || '', contact.ramal3 || ''];
      setRamais(newRamais.slice(0, MAX_RAMAIS));

      const newTelefones = [contact.telefone1 || '', contact.telefone2 || ''];
      setTelefones(newTelefones.slice(0, MAX_TELEFONES));
      
      setCelular(contact.celular || '');
      setObservacoes(contact.observacoes || '');
    }
  };

  const handleRamalChange = (index: number, value: string) => {
    const newRamais = [...ramais];
    newRamais[index] = value;
    setRamais(newRamais);
  };

  const handleTelefoneChange = (index: number, value: string) => {
    const newTelefones = [...telefones];
    newTelefones[index] = value;
    setTelefones(newTelefones);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulating an API call
    await new Promise(resolve => setTimeout(resolve, 1500));

    const updatedData = {
      contactId: selectedContact?.id,
      ramal1: ramais[0],
      ramal2: ramais[1],
      ramal3: ramais[2],
      telefone1: telefones[0],
      telefone2: telefones[1],
      celular: celular,
      observacoes: observacoes,
    };
    console.log('Dados a serem enviados:', updatedData);

    setIsLoading(false);
    
    // Set the update timestamp for the 4-month cycle logic
    setLastUpdateTimestamp(new Date().toISOString());
    // Mark as completed for the current session
    sessionStorage.setItem('profileUpdated', 'true');

    toast({
      title: 'Sucesso!',
      description: 'Seu cadastro foi atualizado. Você será redirecionado para o login.',
    });
    
    setTimeout(() => {
      router.push('/login');
    }, 2000);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6 py-4">
      <div className="grid grid-cols-1 gap-4">
        <div className="space-y-2">
            <Label htmlFor="setor">Setor</Label>
            <Select onValueChange={handleSectorChange} value={selectedSector}>
              <SelectTrigger id="setor">
                <SelectValue placeholder="Selecione seu setor" />
              </SelectTrigger>
              <SelectContent>
                {uniqueSectors.map(sector => (
                  <SelectItem key={sector} value={sector}>{sector}</SelectItem>
                ))}
              </SelectContent>
            </Select>
        </div>

        {selectedSector && (
          <div className="space-y-2">
            <Label htmlFor="nome">Usuário</Label>
            <Select onValueChange={handleNameChange} disabled={!availableNames.length}>
              <SelectTrigger id="nome">
                <SelectValue placeholder="Selecione seu nome" />
              </SelectTrigger>
              <SelectContent>
                {availableNames.map(name => (
                  <SelectItem key={name} value={name}>{name}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>

      {selectedContact && (
        <div className="space-y-6 border-t pt-6">
          <div className="space-y-4">
            <Label>Ramais</Label>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {ramais.map((ramal, i) => (
                <Input
                  key={`ramal-${i}`}
                  id={`ramal-${i}`}
                  placeholder={`Ramal ${i + 1}`}
                  value={ramal}
                  onChange={e => handleRamalChange(i, e.target.value)}
                />
              ))}
            </div>
          </div>
          <div className="space-y-4">
            <Label>Telefones</Label>
             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {telefones.map((tel, i) => (
                <Input
                  key={`telefone-${i}`}
                  id={`telefone-${i}`}
                  placeholder={`Telefone ${i + 1}`}
                  value={tel}
                  onChange={e => handleTelefoneChange(i, e.target.value)}
                />
              ))}
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="celular">Celular</Label>
            <Input id="celular" value={celular} onChange={e => setCelular(e.target.value)} placeholder="Celular" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="observacoes">Observações</Label>
            <Input id="observacoes" value={observacoes} onChange={e => setObservacoes(e.target.value)} placeholder="Observações" />
          </div>
        </div>
      )}
      
      <div className="flex justify-end mt-6">
        <Button type="submit" disabled={isLoading || !selectedContact}>
          {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : "Salvar e Continuar"}
        </Button>
      </div>
    </form>
  );
}
