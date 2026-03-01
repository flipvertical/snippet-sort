import Link from "next/link";
import { notFound } from "next/navigation";
import { getDb, initDb } from "@/lib/db";
import { Set, Block } from "@/lib/types";
import CanvasWrapper from "@/components/CanvasWrapper";

export const dynamic = "force-dynamic";

export default async function SetPage({ params }: { params: { id: string } }) {
  await initDb();
  const db = getDb();
  const setResult = await db.execute({
    sql: "SELECT * FROM sets WHERE id = ?",
    args: [Number(params.id)],
  });

  if (setResult.rows.length === 0) notFound();
  const set = setResult.rows[0] as unknown as Set;

  const blocksResult = await db.execute({
    sql: "SELECT * FROM blocks WHERE set_id = ? ORDER BY display_order",
    args: [Number(params.id)],
  });
  const blocks = blocksResult.rows as unknown as Block[];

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
