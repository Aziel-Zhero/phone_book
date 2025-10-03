
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Stethoscope } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function MedicosCooperadosPage() {
  return (
    <ContactList 
      title="Médicos Cooperados"
      contacts={contacts.filter(c => c.cargo.toLowerCase().includes('médico'))}
      icon={<Stethoscope className="h-6 w-6 text-primary" />}
    />
  );
}
