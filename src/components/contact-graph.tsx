'use client';
import React, { useMemo, useEffect } from 'react';
import ReactFlow, { Background, Controls, Node, Edge } from 'reactflow';
import 'reactflow/dist/style.css';
import { gsap } from 'gsap';

import { contacts } from '@/lib/contacts-data';
import ContactNode from './contact-node';

const nodeTypes = {
  contactNode: ContactNode,
};

const initialEdges: Edge[] = [];

const ContactGraph = () => {
  const nodes = useMemo(() => {
    const graphNodes: Node[] = contacts.map((contact, i) => {
      const angle = (i / contacts.length) * 2 * Math.PI;
      const radius = contacts.length > 5 ? 350 : 250;
      return {
        id: contact.id.toString(),
        type: 'contactNode',
        data: { ...contact },
        position: {
          x: Math.cos(angle) * radius * 1.5,
          y: Math.sin(angle) * radius,
        },
      };
    });
    return graphNodes;
  }, []);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } });
    tl.fromTo(
      '.react-flow__node',
      { opacity: 0, scale: 0.3 },
      { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1 }
    );
  }, [nodes]);

  return (
    <ReactFlow
      nodes={nodes}
      edges={initialEdges}
      nodeTypes={nodeTypes}
      fitView
      className="bg-background"
    >
      <Background color="#00521F" gap={16} />
      <Controls />
    </ReactFlow>
  );
};

export default ContactGraph;
