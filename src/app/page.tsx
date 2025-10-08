
'use client';

import React, { useMemo } from 'react';
import ReactFlow, { Background } from 'reactflow';
import 'reactflow/dist/style.css';
import Image from 'next/image';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

import { contacts } from '@/lib/contacts-data';
import type { Contact } from '@/lib/contacts-data';
import ContactNode from '@/components/contact-node';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TreeDeciduous } from 'lucide-react';

const nodeTypes = {
  contact: ContactNode,
};

const nodePositions: { [key: number]: { x: number; y: number } } = {
  1: { x: 350, y: -200 },   // Aziel Asaffe
  2: { x: -50, y: -200 },  // Danilo Brito
  3: { x: -350, y: -100 }, // Edmilson Braz
  4: { x: -400, y: 100 },   // Mirian Barros
  5: { x: -350, y: 300 },   // Naomi
  6: { x: -50, y: 400 },    // Guilherme Massarent
  7: { x: 350, y: 400 },    // Caio Humberto
  8: { x: 650, y: 300 },    // Adriano Silverio
  9: { x: 700, y: 100 },   // Elivelton
  10: { x: 650, y: -100 },  // Evertom
};


export default function Home() {
  const { initialNodes, initialEdges } = useMemo(() => {
    const nodes: any[] = [];
    const edges: any[] = [];
    
    const nodeIds = contacts.map(c => c.id.toString());

    contacts.forEach((contact: Contact, i: number) => {
      const position = nodePositions[contact.id] || { x: Math.random() * 800 - 400, y: Math.random() * 600 - 300 };
      nodes.push({
        id: contact.id.toString(),
        type: 'contact',
        position: position,
        data: contact,
      });

      // Connect to the next node in the list to form a loop
      const nextNodeId = nodeIds[(i + 1) % nodeIds.length];
      edges.push({
        id: `e${contact.id}-${nextNodeId}`,
        source: contact.id.toString(),
        target: nextNodeId,
        animated: true,
        style: { stroke: 'hsl(var(--primary))', strokeWidth: 2, opacity: 0.5 },
      });
    });

    return { initialNodes: nodes, initialEdges: edges };
  }, []);

  return (
    <div className="bg-background text-foreground h-screen flex flex-col">
       <header className="sticky top-0 z-10 w-full border-b bg-primary text-primary-foreground shadow-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard">
            <Image src="/logocoop.png" alt="Logo" width={150} height={40} />
          </Link>
          <nav className="flex items-center gap-2">
             <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="ghost" className="hover:bg-primary/80 hover:text-primary-foreground">Relatar Problema</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Como Relatar um Problema</AlertDialogTitle>
                  <AlertDialogDescription asChild>
                    <div>
                      <div className="py-4">
                        Para relatar um problema, erro ou sugerir uma melhoria, por favor, utilize o nosso sistema de chamados GLPI.
                      </div>
                      <div>
                        Clique no botão abaixo para ser redirecionado e abrir um novo chamado. Descreva o problema com o máximo de detalhes possível.
                      </div>
                    </div>
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                   <AlertDialogCancel>Fechar</AlertDialogCancel>
                   <AlertDialogAction asChild>
                    <a href="http://192.168.30.234/glpi/index.php?noAUTO=1" target="_blank" rel="noopener noreferrer">
                      Ir para o GLPI
                    </a>
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
            <Button variant="ghost" asChild className="hover:bg-primary/80 hover:text-primary-foreground">
              <Link href="/login">Login</Link>
            </Button>
          </nav>
        </div>
      </header>
      <main className="flex-1 relative">
        <div className="absolute inset-0 z-0">
          <ReactFlow
            nodes={initialNodes}
            edges={initialEdges}
            nodeTypes={nodeTypes}
            fitView
            className="bg-background"
            proOptions={{ hideAttribution: true }}
            zoomOnScroll={true}
            panOnDrag={true}
            preventScrolling={false}
            nodesDraggable={true}
            nodesConnectable={false}
            elementsSelectable={true}
          >
            <Background />
          </ReactFlow>
        </div>
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <div className="text-center flex flex-col items-center gap-4">
             <div className="flex items-center gap-4 text-primary/30 opacity-80">
                <TreeDeciduous className="h-16 w-16" />
                <span className="font-bold text-4xl">AGENDA<br/>TELEFONICA</span>
             </div>
          </div>
        </div>
      </main>
    </div>
  );
}
