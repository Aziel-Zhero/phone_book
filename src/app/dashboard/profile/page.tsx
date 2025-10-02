
'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Phone, User, Building, Users, Briefcase } from 'lucide-react';

export default function ProfilePage() {
  // Mock data - replace with actual user data
  const userData = {
    name: 'Nome do Usuário',
    avatar: 'https://picsum.photos/seed/avatar/100/100',
    initials: 'NU',
    group: 'Administradores',
    sector: 'Tecnologia da Informação',
    extensions: ['1234', '5678'],
    phone: '(12) 99999-8888',
  };

  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <User className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Meu Perfil</h1>
      </div>

      <Card>
        <CardHeader className="flex flex-col items-center text-center">
          <Avatar className="h-24 w-24 mb-4 border-2 border-primary">
            <AvatarImage src={userData.avatar} alt={userData.name} />
            <AvatarFallback>{userData.initials}</AvatarFallback>
          </Avatar>
          <CardTitle className="text-2xl">{userData.name}</CardTitle>
          <CardDescription className="flex items-center gap-2 text-muted-foreground">
            <Users className="h-4 w-4" /> {userData.group}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="sector" className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4" /> Setor
                </Label>
                <Input id="sector" value={userData.sector} readOnly />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2">
                  <Phone className="h-4 w-4" /> Telefone
                </Label>
                <Input id="phone" value={userData.phone} readOnly />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="extensions" className="flex items-center gap-2">
                <Building className="h-4 w-4" /> Ramais
              </Label>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {userData.extensions.map((ext, index) => (
                  <Input
                    key={index}
                    id={`extension-${index}`}
                    value={ext}
                    readOnly
                  />
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <Button>Editar Perfil</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
