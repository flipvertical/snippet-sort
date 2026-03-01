"use client";

import { ParsedBlock } from "@/lib/types";
import { getBlockColor } from "@/lib/colors";

export default function BlockPreview({ blocks }: { blocks: ParsedBlock[] }) {
  if (blocks.length === 0) return null;

  return (
    <div className="space-y-2">
      <p className="text-sm text-gray-600 font-medium">
        {blocks.length} block{blocks.length !== 1 ? "s" : ""} detected
      </p>
      <div className="flex flex-wrap gap-2">
        {blocks.map((block, i) => {
          const color = getBlockColor(block.type);
          return (
            <div
              key={i}
              className="rounded px-3 py-2 text-sm max-w-xs"
              style={{ backgroundColor: color.bg, borderLeft: `4px solid ${color.border}` }}
            >
              <span
                className="text-xs font-semibold px-1.5 py-0.5 rounded uppercase"
                style={{ backgroundColor: color.badge }}
              >
                {block.type}
              </span>
              <p className="mt-1 text-gray-800 line-clamp-2">{block.content}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
