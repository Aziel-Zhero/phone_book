
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { UserCog } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function FuncionariosPage() {
  return (
    <ContactList 
      title="Funcionários"
      contacts={contacts} // Mostra todos os contatos como funcionários
      icon={<UserCog className="h-6 w-6 text-primary" />}
    />
  );
}
