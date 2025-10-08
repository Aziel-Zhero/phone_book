
'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { Users, Phone, Building2, TrendingUp, Download } from 'lucide-react';
import { Area, AreaChart, CartesianGrid, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart';
import { Button } from '@/components/ui/button';
import { contacts } from '@/lib/contacts-data';


const stats = [
  {
    title: 'Total de Ramais',
    value: '352',
    icon: Building2,
    description: 'Ramais ativos no sistema',
  },
  {
    title: 'Total de Telefones',
    value: '589',
    icon: Phone,
    description: 'Telefones cadastrados',
  },
  {
    title: 'Total de Acessos',
    value: '12,4k',
    icon: Users,
    description: 'Acessos no último mês',
  },
];

const chartData = [
  { month: "Jan '24", accesses: 1890 },
  { month: "Fev '24", accesses: 2150 },
  { month: "Mar '24", accesses: 2050 },
  { month: "Abr '24", accesses: 2780 },
  { month: "Mai '24", accesses: 2500 },
  { month: "Jun '24", accesses: 3120 },
]

const chartConfig = {
  accesses: {
    label: "Acessos",
    color: "hsl(var(--primary))",
  },
}

export default function StatsPage() {

  const handleGenerateReport = () => {
    const headers = ['Usuário', 'Setor', 'Ramal 1', 'Ramal 2', 'Ramal 3', 'Telefone 1', 'Telefone 2', 'Celular', 'Observações'];
    
    const sanitizeCell = (cellValue: string | undefined | null): string => {
        if (cellValue === null || cellValue === undefined) {
            return '""';
        }
        const str = String(cellValue);
        // Envolve o valor em aspas duplas se contiver ponto e vírgula, aspas ou nova linha
        if (str.includes(';') || str.includes('"') || str.includes('\n')) {
            // Escapa aspas duplas existentes duplicando-as
            return `"${str.replace(/"/g, '""')}"`;
        }
        return `"${str}"`; // Envolve todos os valores em aspas para consistência
    };

    const csvRows = contacts.map(c => 
        [
            sanitizeCell(c.nome),
            sanitizeCell(c.setor),
            sanitizeCell(c.ramal1),
            sanitizeCell(c.ramal2),
            sanitizeCell(c.ramal3),
            sanitizeCell(c.telefone1),
            sanitizeCell(c.telefone2),
            sanitizeCell(c.celular),
            sanitizeCell(c.observacoes)
        ].join(';')
    );

    const csvContent = [
        headers.join(';'),
        ...csvRows
    ].join('\n');

    // Add BOM for Excel compatibility with UTF-8
    const bom = new Uint8Array([0xEF, 0xBB, 0xBF]);
    const blob = new Blob([bom, csvContent], { type: 'text/csv;charset=utf-8;' });
    
    const link = document.createElement('a');
    if (link.href) {
      URL.revokeObjectURL(link.href);
    }
    const url = URL.createObjectURL(blob);
    link.href = url;
    link.setAttribute('download', 'relatorio_contatos.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };


  return (
    <div className="flex-1">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="w-6 h-6 text-primary">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
          </svg>
          <h1 className="text-2xl font-bold text-primary">Dashboard de Estatísticas</h1>
        </div>
        <Button variant="outline" onClick={handleGenerateReport}>
          <Download className="mr-2 h-4 w-4" />
          Gerar Relatório
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                {stat.title}
              </CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <p className="text-xs text-muted-foreground">
                {stat.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="mt-8">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Acessos ao Sistema
            </CardTitle>
            <CardDescription>
              Total de acessos dos últimos 6 meses.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-72 w-full">
            <ChartContainer config={chartConfig} className="w-full h-full">
              <AreaChart
                data={chartData}
                margin={{
                  left: 12,
                  right: 12,
                  top: 5,
                  bottom: 5,
                }}
              >
                <CartesianGrid vertical={false} strokeDasharray="3 3" />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                  tickFormatter={(value) => value.slice(0, 3)}
                />
                 <Tooltip
                  cursor={false}
                  content={<ChartTooltipContent indicator="dot" />}
                />
                <defs>
                  <linearGradient id="fillAccesses" x1="0" y1="0" x2="0" y2="1">
                    <stop
                      offset="5%"
                      stopColor="var(--color-accesses)"
                      stopOpacity={0.8}
                    />
                    <stop
                      offset="95%"
                      stopColor="var(--color-accesses)"
                      stopOpacity={0.1}
                    />
                  </linearGradient>
                </defs>
                <Area
                  dataKey="accesses"
                  type="natural"
                  fill="url(#fillAccesses)"
                  stroke="var(--color-accesses)"
                  stackId="a"
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>

    </div>
  );
}
