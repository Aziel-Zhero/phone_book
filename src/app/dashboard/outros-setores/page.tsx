
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Users2 } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function OutrosSetoresPage() {
  // Example filtering, adjust as needed
  const setoresPrincipais = ['tecnologia da informação', 'hospital', 'sede', 'unimeds', 'corporativos', 'médicos cooperados', 'outros médicos', 'funcionários', 'ex-funcionários'];
  return (
    <ContactList 
      title="Outros Setores"
      contacts={contacts.filter(c => !setoresPrincipais.includes(c.setor.toLowerCase()))}
      icon={<Users2 className="h-6 w-6 text-primary" />}
    />
  );
}
