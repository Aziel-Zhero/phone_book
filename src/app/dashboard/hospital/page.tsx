
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Building } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function HospitalPage() {
  return (
    <ContactList 
      title="Hospital"
      contacts={contacts.filter(c => c.setor.toLowerCase().includes('hospital'))}
      icon={<Building className="h-6 w-6 text-primary" />}
    />
  );
}
