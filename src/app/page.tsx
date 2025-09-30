
'use client';

import React, { useMemo } from 'react';
import ReactFlow, { Background } from 'reactflow';
import 'reactflow/dist/style.css';

import { contacts } from '@/lib/contacts-data';
import type { Contact } from '@/lib/contacts-data';
import ContactNode from '@/components/contact-node';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

const nodeTypes = {
  contact: ContactNode,
};

const CIRCLE_RADIUS = 800;
const NODE_WIDTH = 320;
const NODE_HEIGHT = 190;

export default function Home() {
  const { initialNodes, initialEdges } = useMemo(() => {
    const nodes: any[] = [];
    const edges: any[] = [];
    const numNodes = contacts.length;
    const centerX = 0;
    const centerY = 50; // Pushed down to avoid header overlap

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

      // Create circular edges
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
            <Image src="/logocoop.png" alt="Unimed Logo" width={150} height={40} />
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
            <Image src="/logocoop.png" alt="Unimed Logo" width={240} height={64} className="opacity-80"/>
          </div>
        </div>
      </main>
    </div>
  );
}
