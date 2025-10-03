
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Briefcase } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function SedePage() {
  return (
    <ContactList 
      title="Sede"
      contacts={contacts.filter(c => c.setor.toLowerCase().includes('sede'))}
      icon={<Briefcase className="h-6 w-6 text-primary" />}
    />
  );
}
