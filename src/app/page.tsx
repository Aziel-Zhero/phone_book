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

const CIRCLE_RADIUS = 400;
const NODE_WIDTH = 320;
const NODE_HEIGHT = 190;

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

export default function Home() {
  const { initialNodes, initialEdges } = useMemo(() => {
    const nodes: any[] = [];
    const edges: any[] = [];
    const numNodes = contacts.length;
    const centerX = 0;
    const centerY = 150; 

    contacts.forEach((contact: Contact, i: number) => {
      const angle = (i / numNodes) * 2 * Math.PI;
      const x = centerX + CIRCLE_RADIUS * Math.cos(angle) - NODE_WIDTH / 2;
      const y = centerY + CIRCLE_RADIUS * Math.sin(angle) - NODE_HEIGHT / 2;

      nodes.push({
        id: contact.id.toString(),
        type: 'contact',
        position: { x, y },
        data: contact,
      });

      const nextNodeId = contacts[(i + 1) % numNodes].id.toString();
      edges.push({
        id: `e${contact.id}-${nextNodeId}`,
        source: contact.id.toString(),
        target: nextNodeId,
        animated: true,
        style: { stroke: 'hsl(var(--primary))', strokeWidth: 2 },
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
            zoomOnScroll={false}
            panOnDrag={false}
            preventScrolling={false}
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
