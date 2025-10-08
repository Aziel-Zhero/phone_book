
'use client';

import * as React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Contact } from '@/lib/contacts-data';
import Image from 'next/image';
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface ContactListProps {
    title: string;
    contacts: Contact[];
    icon: React.ReactNode;
}

const getRowsPerPage = (height: number) => {
  if (height > 1080) return 13;
  if (height > 920) return 9;
  if (height > 768) return 7;
  return 6;
};

export default function ContactList({ title, contacts, icon }: ContactListProps) {
  const [filter, setFilter] = React.useState('');
  const [currentPage, setCurrentPage] = React.useState(1);
  const [rowsPerPage, setRowsPerPage] = React.useState(10); 
  const [filteredContacts, setFilteredContacts] = React.useState<Contact[]>(contacts);
  const tableContainerRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const handleResize = () => {
      if (tableContainerRef.current) {
        setRowsPerPage(getRowsPerPage(tableContainerRef.current.clientHeight));
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    
    // Also run on initial mount
    const timeoutId = setTimeout(handleResize, 0);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    }
  }, []);

  React.useEffect(() => {
    const lowercasedFilter = filter.toLowerCase();
    const filtered = contacts.filter(contact =>
      contact.nome.toLowerCase().includes(lowercasedFilter) ||
      contact.setor.toLowerCase().includes(lowercasedFilter) ||
      (contact.ramal1 && contact.ramal1.toLowerCase().includes(lowercasedFilter)) ||
      (contact.ramal2 && contact.ramal2.toLowerCase().includes(lowercasedFilter)) ||
      (contact.ramal3 && contact.ramal3.toLowerCase().includes(lowercasedFilter)) ||
      (contact.telefone1 && contact.telefone1.toLowerCase().includes(lowercasedFilter)) ||
      (contact.telefone2 && contact.telefone2.toLowerCase().includes(lowercasedFilter)) ||
      (contact.celular && contact.celular.toLowerCase().includes(lowercasedFilter)) ||
      (contact.observacoes && contact.observacoes.toLowerCase().includes(lowercasedFilter))
    );
    setFilteredContacts(filtered);
    setCurrentPage(1);
  }, [filter, contacts]);

  const totalPages = Math.ceil(filteredContacts.length / rowsPerPage);

  const paginatedContacts = filteredContacts.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleFirstPage = () => setCurrentPage(1);
  const handlePreviousPage = () => setCurrentPage(prev => Math.max(prev - 1, 1));
  const handleNextPage = () => setCurrentPage(prev => Math.min(prev + 1, totalPages));
  const handleLastPage = () => setCurrentPage(totalPages);

  return (
    <div className="flex flex-1 flex-col h-full">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
        <div className="flex items-center gap-2">
          {icon}
          <h1 className="text-2xl font-bold text-primary">{title}</h1>
        </div>
        <div className="relative w-full sm:w-auto sm:min-w-80">
           <div className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">
             <Image src="/search.png" alt="Buscar" width={20} height={20} className="opacity-60" />
           </div>
           <Input
            type="text"
            placeholder="Buscar por usuário, setor, ramal..."
            className="w-full pl-10 pr-4 py-2"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>
      </div>

      <div ref={tableContainerRef} className="flex-1 overflow-auto rounded-lg border bg-card shadow-sm hidden md:block">
        <Table>
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
              <TableHead>Setor</TableHead>
              <TableHead>Usuário</TableHead>
              <TableHead>Ramal 1</TableHead>
              <TableHead>Ramal 2</TableHead>
              <TableHead>Ramal 3</TableHead>
              <TableHead>Telefone 1</TableHead>
              <TableHead>Telefone 2</TableHead>
              <TableHead>Celular</TableHead>
              <TableHead>Observações</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedContacts.length > 0 ? (
              paginatedContacts.map((contact) => (
                <TableRow key={contact.id}>
                  <TableCell className="py-2 px-4">{contact.setor}</TableCell>
                  <TableCell className="font-medium py-2 px-4">{contact.nome}</TableCell>
                  <TableCell className="py-2 px-4">{contact.ramal1}</TableCell>
                  <TableCell className="py-2 px-4">{contact.ramal2}</TableCell>
                  <TableCell className="py-2 px-4">{contact.ramal3}</TableCell>
                  <TableCell className="py-2 px-4">{contact.telefone1}</TableCell>
                  <TableCell className="py-2 px-4">{contact.telefone2}</TableCell>
                  <TableCell className="py-2 px-4">{contact.celular}</TableCell>
                  <TableCell className="py-2 px-4">{contact.observacoes}</TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell colSpan={9} className="h-24 text-center">
                  Nenhum resultado encontrado.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <div className="grid grid-cols-1 gap-4 md:hidden">
        {paginatedContacts.length > 0 ? (
          paginatedContacts.map((contact) => (
            <Card key={contact.id} className="bg-card">
              <CardHeader className="p-4">
                <CardTitle className="text-base">{contact.nome}</CardTitle>
              </CardHeader>
              <CardContent className="p-4 pt-0 text-sm space-y-1">
                <p><strong>Setor:</strong> {contact.setor}</p>
                <p><strong>Ramal 1:</strong> {contact.ramal1 || 'N/A'}</p>
                 <p><strong>Ramal 2:</strong> {contact.ramal2 || 'N/A'}</p>
                <p><strong>Telefone 1:</strong> {contact.telefone1 || 'N/A'}</p>
                <p><strong>Celular:</strong> {contact.celular || 'N/A'}</p>
                <p><strong>Observações:</strong> {contact.observacoes || 'N/A'}</p>
              </CardContent>
            </Card>
          ))
        ) : (
           <div className="text-center py-10 col-span-1">
            Nenhum resultado encontrado.
          </div>
        )}
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-end space-x-2 py-4">
          <span className="text-sm text-muted-foreground">
            Página {currentPage} de {totalPages}
          </span>
          <Button
            variant="outline"
            size="icon"
            onClick={handleFirstPage}
            disabled={currentPage === 1}
          >
            <ChevronsLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleLastPage}
            disabled={currentPage === totalPages}
          >
            <ChevronsRight className="h-4 w-4" />
          </Button>
        </div>
      )}
    </div>
  );
}
