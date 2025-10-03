
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { UserMd } from 'lucide-react'; // Placeholder, you might need a different icon
import ContactList from '@/components/ContactList';
import { Stethoscope } from 'lucide-react';


export default function OutrosMedicosPage() {
  return (
    <ContactList 
      title="Outros Médicos"
      contacts={contacts.filter(c => c.cargo.toLowerCase().includes('médico'))}
      icon={<Stethoscope className="h-6 w-6 text-primary" />}
    />
  );
}
