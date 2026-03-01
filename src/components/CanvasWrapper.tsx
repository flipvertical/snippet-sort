"use client";

import dynamic from "next/dynamic";
import { Block } from "@/lib/types";

const Canvas = dynamic(() => import("./Canvas"), { ssr: false });

export default function CanvasWrapper({ blocks }: { blocks: Block[] }) {
  return <Canvas blocks={blocks} />;
}
