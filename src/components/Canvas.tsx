"use client";

import { useState, useMemo, useCallback } from "react";
import { TransformWrapper, TransformComponent } from "react-zoom-pan-pinch";
import { Block } from "@/lib/types";
import { randomizePositions } from "@/lib/randomize";
import DraggableBlock from "./DraggableBlock";

interface CanvasProps {
  blocks: Block[];
}

const CANVAS_WIDTH = 3000;
const CANVAS_HEIGHT = 2000;

export default function Canvas({ blocks }: CanvasProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [resetKey, setResetKey] = useState(0);

  const positions = useMemo(() => {
    return randomizePositions(
      blocks.map((b) => b.id),
      CANVAS_WIDTH,
      CANVAS_HEIGHT
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [blocks, resetKey]);

  const positionMap = useMemo(() => {
    const map: Record<number, { x: number; y: number }> = {};
    for (const p of positions) {
      map[p.id] = { x: p.x, y: p.y };
    }
    return map;
  }, [positions]);

  const handleDragStart = useCallback(() => setIsDragging(true), []);
  const handleDragStop = useCallback(() => setIsDragging(false), []);

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-3 right-3 z-10 flex gap-2">
        <button
          onClick={() => setResetKey((k) => k + 1)}
          className="bg-white border border-gray-300 text-sm px-3 py-1.5 rounded shadow-sm hover:bg-gray-50"
        >
          Shuffle
        </button>
      </div>
      <div className="absolute bottom-3 left-3 z-10 text-xs text-gray-400">
        Scroll to zoom &middot; Drag empty space to pan &middot; Drag blocks to move
      </div>
      <TransformWrapper
        initialScale={0.7}
        minScale={0.2}
        maxScale={3}
        limitToBounds={false}
        panning={{
          disabled: isDragging,
          excluded: ["draggable-block"],
        }}
        wheel={{
          disabled: isDragging,
          step: 0.1,
        }}
      >
        <TransformComponent
          wrapperStyle={{ width: "100%", height: "100%" }}
          contentStyle={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}
        >
          <div
            className="relative bg-white"
            style={{ width: CANVAS_WIDTH, height: CANVAS_HEIGHT }}
          >
            {/* Subtle grid pattern */}
            <div
              className="absolute inset-0 opacity-[0.03]"
              style={{
                backgroundImage:
                  "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            />
            {blocks.map((block) => {
              const pos = positionMap[block.id];
              if (!pos) return null;
              return (
                <DraggableBlock
                  key={`${block.id}-${resetKey}`}
                  block={block}
                  defaultPosition={pos}
                  onDragStart={handleDragStart}
                  onDragStop={handleDragStop}
                />
              );
            })}
          </div>
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
