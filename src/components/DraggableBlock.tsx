"use client";

import { useRef } from "react";
import Draggable from "react-draggable";
import { useTransformContext } from "react-zoom-pan-pinch";
import { Block } from "@/lib/types";
import { getBlockColor } from "@/lib/colors";

interface DraggableBlockProps {
  block: Block;
  defaultPosition: { x: number; y: number };
  onDragStart: () => void;
  onDragStop: () => void;
}

export default function DraggableBlock({
  block,
  defaultPosition,
  onDragStart,
  onDragStop,
}: DraggableBlockProps) {
  const nodeRef = useRef<HTMLDivElement>(null);
  const { transformState } = useTransformContext();
  const color = getBlockColor(block.type);

  return (
    <Draggable
      nodeRef={nodeRef}
      defaultPosition={defaultPosition}
      scale={transformState.scale}
      onStart={onDragStart}
      onStop={onDragStop}
    >
      <div
        ref={nodeRef}
        className="draggable-block absolute rounded-lg shadow-md px-4 py-3 max-w-[350px] min-w-[200px] cursor-grab active:cursor-grabbing select-none"
        style={{ backgroundColor: color.bg, borderLeft: `4px solid ${color.border}` }}
      >
        <span
          className="text-xs font-bold px-2 py-0.5 rounded uppercase tracking-wide"
          style={{ backgroundColor: color.badge }}
        >
          {block.type}
        </span>
        <p className="mt-2 text-sm text-gray-800 leading-relaxed">
          {block.content}
        </p>
      </div>
    </Draggable>
  );
}
