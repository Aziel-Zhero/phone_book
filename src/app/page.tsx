'use client';

import React, { useMemo } from 'react';
import ReactFlow, { Background } from 'reactflow';
import 'reactflow/dist/style.css';

import { contacts } from '@/lib/contacts-data';
import type { Contact } from '@/lib/contacts-data';
import ContactNode from '@/components/contact-node';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { TreeDeciduous } from 'lucide-react';

const nodeTypes = {
  contact: ContactNode,
};

function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="bg-primary rounded-full p-2">
        <TreeDeciduous className="h-6 w-6 text-primary-foreground" />
      </div>
      <span className="font-bold text-xl text-primary hidden sm:inline">AGENDA</span>
    </div>
  )
}

const nodePositions: { [key: number]: { x: number; y: number } } = {
  1: { x: 350, y: -200 },   // Joao
  2: { x: -50, y: -200 },  // Maria
  3: { x: -350, y: -100 }, // Carlos
  4: { x: -400, y: 100 },   // Ana
  5: { x: -350, y: 300 },   // Pedro
  6: { x: -50, y: 400 },    // Juliana
  7: { x: 350, y: 400 },    // Lucas
  8: { x: 650, y: 300 },    // Beatriz
  9: { x: 700, y: 100 },   // Fernando
  10: { x: 650, y: -100 },  // Camila
  11: { x: 0, y: 0 },    // Ricardo - near center
  12: { x: 300, y: 150 }    // Fernanda - near center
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
      <header className="sticky top-0 z-10 w-full border-b bg-background/80 backdrop-blur-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/dashboard">
            <Logo />
          </Link>
          <nav className="flex items-center gap-2">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/register">Registrar</Link>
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
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="text-center flex flex-col items-center gap-4">
            <h2 className="text-2xl font-bold text-primary">Bem-vindo a Agenda Telefonica</h2>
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
