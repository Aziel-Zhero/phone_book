'use client';

import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Mail, Phone, Settings } from 'lucide-react';
import type { Contact } from '@/lib/contacts-data';
import AnimationSuggester from './animation-suggester';

const ContactNode: React.FC<NodeProps<Contact>> = ({ data }) => {
  const { nome, cargo, email, ramal, celular, id } = data;
  const initials = nome.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();

  return (
    <>
      <Handle type="target" position={Position.Top} className="!bg-accent w-3 h-3" />
      <Card className="w-80 shadow-lg border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 rounded-2xl bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-4 p-4">
          <Avatar className="h-16 w-16 border-2 border-primary/50">
            <AvatarImage src={`https://picsum.photos/seed/${id}/150/150`} alt={nome} data-ai-hint="person portrait" />
            <AvatarFallback className="bg-primary/10 text-primary font-bold">{initials}</AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-lg font-headline text-primary">{nome}</CardTitle>
            <CardDescription className="text-sm text-accent">{cargo}</CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0 space-y-2 text-sm">
          <div className="flex items-center gap-2">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <a href={`mailto:${email}`} className="text-muted-foreground hover:text-primary transition-colors truncate">{email}</a>
          </div>
          {ramal && (
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Ramal: {ramal}</span>
            </div>
          )}
          {celular && (
            <div className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-muted-foreground" />
              <span className="text-muted-foreground">Celular: {celular}</span>
            </div>
          )}
        </CardContent>
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="ghost" size="icon" className="absolute top-2 right-2 text-muted-foreground hover:text-primary">
              <Settings className="h-5 w-5" />
              <span className="sr-only">Animation Settings</span>
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-96" side="right">
            <AnimationSuggester />
          </PopoverContent>
        </Popover>
      </Card>
      <Handle type="source" position={Position.Bottom} className="!bg-accent w-3 h-3" />
    </>
  );
};

export default ContactNode;
