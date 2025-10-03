
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { UserX } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function ExFuncionariosPage() {
  return (
    <ContactList 
      title="Ex-funcionários"
      contacts={contacts.filter(c => c.setor.toLowerCase().includes('ex-'))}
      icon={<UserX className="h-6 w-6 text-primary" />}
    />
  );
}
