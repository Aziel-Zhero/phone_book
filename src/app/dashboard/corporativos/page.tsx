
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Building2 } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function CorporativosPage() {
  return (
    <ContactList 
      title="Corporativos"
      contacts={contacts.filter(c => c.setor.toLowerCase().includes('corporativo'))}
      icon={<Building2 className="h-6 w-6 text-primary" />}
    />
  );
}
