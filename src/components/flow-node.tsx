
'use client';

import React from 'react';
import { Handle, Position, NodeProps } from 'reactflow';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Users, Shield, Menu } from 'lucide-react';

interface FlowNodeData {
  label: string;
  description: string;
  icon?: React.ReactNode;
}

const FlowNode: React.FC<NodeProps<FlowNodeData>> = ({ data, id }) => {
  const { label, description } = data;
  let Icon;
  let avatarContent;

  // Determine icon based on node ID or label
  if (id.includes('user') || id.includes('ti') || id.includes('medico') || id.includes('setor')) {
    Icon = Users;
    avatarContent = <Users className="h-6 w-6 text-primary-foreground" />;
  } else if (id.includes('group')) {
    Icon = Shield;
     avatarContent = <Shield className="h-6 w-6 text-primary-foreground" />;
  } else if (id.includes('permission') || id.includes('menu')) {
    Icon = Menu;
     avatarContent = <Menu className="h-6 w-6 text-primary-foreground" />;
  } else {
    Icon = Users;
     avatarContent = label.substring(0, 1);
  }


  return (
    <>
      <Handle type="target" position={Position.Top} className="!bg-accent w-3 h-3" />
      <Card className="w-64 shadow-lg border-2 border-primary/20 hover:border-primary/50 transition-all duration-300 rounded-2xl bg-card/80 backdrop-blur-sm">
        <CardHeader className="flex flex-row items-center gap-4 p-4">
          <Avatar className="h-12 w-12 border-2 border-primary/50 bg-primary flex items-center justify-center">
            <AvatarFallback className="bg-transparent text-xl font-bold">
                {avatarContent}
            </AvatarFallback>
          </Avatar>
          <div>
            <CardTitle className="text-base font-headline text-primary">{label}</CardTitle>
            <CardDescription className="text-xs text-accent">{description}</CardDescription>
          </div>
        </CardHeader>
      </Card>
      <Handle type="source" position={Position.Bottom} className="!bg-accent w-3 h-3" />
    </>
  );
};

export default FlowNode;
