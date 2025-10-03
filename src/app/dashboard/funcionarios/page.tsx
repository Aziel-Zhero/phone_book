
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { UserCog } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function FuncionariosPage() {
  return (
    <ContactList 
      title="Funcionários"
      contacts={contacts.filter(c => !c.setor.toLowerCase().includes('ex-'))}
      icon={<UserCog className="h-6 w-6 text-primary" />}
    />
  );
}
