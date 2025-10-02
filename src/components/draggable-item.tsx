
'use client';

import { useDrag } from 'react-dnd';

interface DraggableItemProps {
  label: string;
  type: string;
}

export default function DraggableItem({ label, type }: DraggableItemProps) {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: type,
    item: { type, label },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging(),
    }),
    end: (item, monitor) => {
        if (monitor.didDrop()) {
          const dropResult: any = monitor.getDropResult();
          console.log(`Você soltou ${item.label} na ${dropResult.name}!`);
        }
    }
  }));

  const onDragStart = (event: React.DragEvent) => {
    event.dataTransfer.setData('application/reactflow', type);
    event.dataTransfer.setData('application/label', label);
    event.dataTransfer.effectAllowed = 'move';
  }

  return (
    <div
      ref={drag}
      onDragStart={onDragStart}
      draggable
      className="border p-2 rounded-md bg-muted/50 text-sm cursor-grab"
      style={{ opacity: isDragging ? 0.5 : 1 }}
    >
      {label}
    </div>
  );
}
