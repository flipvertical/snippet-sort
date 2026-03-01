import Link from "next/link";
import { getDb, initDb } from "@/lib/db";
import { Set } from "@/lib/types";
import AdminSetForm from "@/components/AdminSetForm";
import DeleteSetButton from "@/components/DeleteSetButton";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  await initDb();
  const db = getDb();
  const result = await db.execute(
    `SELECT s.id, s.name, s.created_at, COUNT(b.id) as block_count
     FROM sets s
     LEFT JOIN blocks b ON b.set_id = s.id
     GROUP BY s.id
     ORDER BY s.created_at DESC`
  );
  const sets = result.rows as unknown as Set[];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-2xl font-bold">Admin — Manage Sets</h1>
        <Link
          href="/"
          className="text-sm text-blue-600 hover:text-blue-800 underline"
        >
          Student View
        </Link>
      </div>

      {/* Existing sets */}
      {sets.length > 0 && (
        <div className="mb-10">
          <h2 className="text-lg font-semibold mb-3">Existing Sets</h2>
          <div className="space-y-2">
            {sets.map((set) => (
              <div
                key={set.id}
                className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-4 py-3"
              >
                <div>
                  <span className="font-medium">{set.name}</span>
                  <span className="text-sm text-gray-500 ml-2">
                    ({set.block_count} block{set.block_count !== 1 ? "s" : ""})
                  </span>
                </div>
                <div className="flex gap-2">
                  <Link
                    href={`/admin-y/${set.id}`}
                    className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1 rounded"
                  >
                    Edit
                  </Link>
                  <DeleteSetButton setId={set.id} setName={set.name} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Create new set */}
      <div className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-lg font-semibold mb-4">Create New Set</h2>
        <AdminSetForm />
      </div>
    </div>
  );
}
