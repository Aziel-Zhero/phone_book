
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Hospital } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function UnimedsPage() {
  return (
    <ContactList 
      title="Unimeds"
      contacts={contacts.filter(c => c.setor.toLowerCase().includes('unimed'))}
      icon={<Hospital className="h-6 w-6 text-primary" />}
    />
  );
}
