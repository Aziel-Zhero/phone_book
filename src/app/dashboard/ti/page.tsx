
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Laptop } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function TiPage() {
  return (
    <ContactList 
      title="Tecnologia da Informação"
      contacts={contacts}
      icon={<Laptop className="h-6 w-6 text-primary" />}
    />
  );
}
