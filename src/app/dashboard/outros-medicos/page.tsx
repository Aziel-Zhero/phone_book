
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Stethoscope } from 'lucide-react';
import ContactList from '@/components/ContactList';


export default function OutrosMedicosPage() {
  return (
    <ContactList 
      title="Outros Médicos"
      contacts={contacts.filter(c => c.setor.toLowerCase().includes('outros médicos'))}
      icon={<Stethoscope className="h-6 w-6 text-primary" />}
    />
  );
}
