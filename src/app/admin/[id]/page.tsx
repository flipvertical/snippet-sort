import Link from "next/link";
import { notFound } from "next/navigation";
import getDb from "@/lib/db";
import { Set, Block } from "@/lib/types";
import AdminSetForm from "@/components/AdminSetForm";

export const dynamic = "force-dynamic";

export default function EditSetPage({ params }: { params: { id: string } }) {
  const db = getDb();
  const set = db.prepare("SELECT * FROM sets WHERE id = ?").get(Number(params.id)) as
    | Set
    | undefined;

  if (!set) notFound();

  const blocks = db
    .prepare("SELECT * FROM blocks WHERE set_id = ? ORDER BY display_order")
    .all(Number(params.id)) as Block[];

  // Reconstruct raw text from blocks
  const rawText = blocks
    .map((b) => `${b.type.charAt(0).toUpperCase() + b.type.slice(1)}: ${b.content}`)
    .join("\n");

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Edit Set</h1>
        <Link
          href="/admin"
          className="text-sm text-blue-600 hover:text-blue-800 underline"
        >
          Back to Admin
        </Link>
      </div>

      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <AdminSetForm
          initialName={set.name}
          initialRawText={rawText}
          setId={set.id}
        />
      </div>
    </div>
  );
}
