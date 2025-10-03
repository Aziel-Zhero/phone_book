
'use client';

import * as React from 'react';
import { contacts } from '@/lib/contacts-data';
import { Star } from 'lucide-react';
import ContactList from '@/components/ContactList';

export default function PersonalizadoPage() {
  return (
    <ContactList 
      title="Personalizado"
      contacts={[]} // Initially empty, to be customized
      icon={<Star className="h-6 w-6 text-primary" />}
    />
  );
}
