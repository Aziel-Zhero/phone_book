
'use client';

import * as React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Info, Milestone } from 'lucide-react';
import Image from 'next/image';

const timelineData = [
  {
    year: '2001-2024',
    title: 'A Primeira Lista',
    image: 'https://picsum.photos/seed/sheet/600/400',
    hint: 'spreadsheet document',
  },
  {
    year: '2024',
    title: 'A Segunda Lista',
    image: 'https://picsum.photos/seed/oldsystem/600/400',
    hint: 'old software',
  },
  {
    year: '2025',
    title: 'A Agenda Atual',
    image: 'https://picsum.photos/seed/newsystem/600/400',
    hint: 'modern interface',
  },
];

export default function AboutPage() {
  return (
    <div className="flex-1">
      <div className="flex items-center gap-2 mb-6">
        <Info className="h-6 w-6 text-primary" />
        <h1 className="text-2xl font-bold text-primary">Sobre a Nova Agenda</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Uma Nova Experiência em Comunicação</CardTitle>
          <CardDescription>
            Bem-vindo à mais recente evolução da nossa agenda de contatos.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 text-muted-foreground">
          <p>
            Entendemos que uma comunicação ágil e eficiente é a base para um bom trabalho. Por isso, repensamos completamente a nossa antiga lista de ramais, transformando-a em uma ferramenta moderna, rápida e, por que não, divertida.
          </p>
          <p>
            A nova interface foi desenhada para ser intuitiva, permitindo que você encontre o que precisa em segundos. Mas não paramos por aí! Introduzimos os <strong className="text-primary/90">temas sazonais</strong>, que mudam a aparência do sistema para celebrar datas especiais e campanhas importantes, tornando a rotina de trabalho um pouco mais leve e engajadora.
          </p>
        </CardContent>
      </Card>

      <div className="mt-8">
        <h2 className="text-xl font-bold text-primary mb-4 flex items-center gap-2">
          <Milestone />
          Nossa Linha do Tempo
        </h2>
        
        {/* Horizontal Timeline for larger screens */}
        <div className="hidden md:flex justify-center mt-32 mb-40">
            <div className="relative w-full max-w-5xl">
                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-border -translate-y-1/2"></div>
                <div className="flex justify-between relative">
                    {timelineData.map((item, index) => (
                        <div key={index} className="relative flex-1">
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-primary shadow-xl">
                               <div className="h-3 w-3 bg-primary-foreground rounded-full"></div>
                            </div>
                            {index % 2 === 0 ? (
                                <>
                                    {/* Text above, Image below */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 w-48 text-center">
                                        <p className="text-sm font-semibold text-primary">{item.year}</p>
                                        <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                                    </div>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 w-48">
                                        <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-border shadow-lg">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                                data-ai-hint={item.hint}
                                            />
                                        </div>
                                    </div>
                                </>
                            ) : (
                                <>
                                     {/* Image above, Text below */}
                                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-6 w-48">
                                        <div className="relative w-full aspect-video rounded-lg overflow-hidden border-2 border-border shadow-lg">
                                            <Image
                                                src={item.image}
                                                alt={item.title}
                                                fill
                                                className="object-cover"
                                                data-ai-hint={item.hint}
                                            />
                                        </div>
                                    </div>
                                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-6 w-48 text-center">
                                        <p className="text-sm font-semibold text-primary">{item.year}</p>
                                        <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                                    </div>
                                </>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Vertical Timeline for smaller screens */}
        <div className="relative wrap overflow-hidden p-4 py-0 md:hidden">
            <div className="absolute left-4 h-full border border-border border-dashed" style={{ transform: 'translateX(-50%)' }}></div>
            {timelineData.map((item, index) => (
                <div key={index} className="mb-8 flex items-center w-full">
                    <div className="z-20 flex items-center order-1 bg-primary shadow-xl w-8 h-8 rounded-full">
                        <div className="h-3 w-3 bg-primary-foreground rounded-full mx-auto"></div>
                    </div>
                    <div className="order-1 w-full ml-4">
                        <Card className="overflow-hidden text-left hover:shadow-lg transition-shadow">
                            <CardHeader className="pb-2">
                                <p className="text-sm font-semibold text-primary">{item.year}</p>
                                <CardTitle className="text-lg">{item.title}</CardTitle>
                            </CardHeader>
                            <CardContent className="flex flex-col items-center gap-4 p-4">
                                <div className="relative w-full aspect-video rounded-lg overflow-hidden border">
                                    <Image
                                        src={item.image}
                                        alt={item.title}
                                        fill
                                        className="object-cover"
                                        data-ai-hint={item.hint}
                                    />
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </div>
  );
}
