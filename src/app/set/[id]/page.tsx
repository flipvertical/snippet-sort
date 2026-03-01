import Link from "next/link";
import { notFound } from "next/navigation";
import getDb from "@/lib/db";
import { Set, Block } from "@/lib/types";
import CanvasWrapper from "@/components/CanvasWrapper";

export const dynamic = "force-dynamic";

export default function SetPage({ params }: { params: { id: string } }) {
  const db = getDb();
  const set = db.prepare("SELECT * FROM sets WHERE id = ?").get(Number(params.id)) as
    | Set
    | undefined;

  if (!set) notFound();

  const blocks = db
    .prepare("SELECT * FROM blocks WHERE set_id = ? ORDER BY display_order")
    .all(Number(params.id)) as Block[];

  return (
    <div className="h-screen flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="text-sm text-blue-600 hover:text-blue-800"
          >
            &larr; Back
          </Link>
          <h1 className="font-semibold text-gray-900">{set.name}</h1>
          <span className="text-sm text-gray-500">
            {blocks.length} blocks
          </span>
        </div>
      </header>
      <main className="flex-1 bg-gray-100 overflow-hidden">
        <CanvasWrapper blocks={blocks} />
      </main>
    </div>
  );
}
