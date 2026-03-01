import Link from "next/link";
import { getDb, initDb } from "@/lib/db";
import { Set } from "@/lib/types";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  await initDb();
  const db = getDb();
  const result = await db.execute(
    `SELECT s.id, s.name, s.created_at, COUNT(b.id) as block_count
     FROM sets s
     LEFT JOIN blocks b ON b.set_id = s.id
     GROUP BY s.id
     ORDER BY s.name ASC`
  );
  const sets = result.rows as unknown as Set[];

  return (
    <div className="max-w-2xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-2">Snippet Sort</h1>
      <p className="text-gray-600 mb-8">
        Choose a set below to start arranging text blocks.
      </p>

      {sets.length === 0 ? (
        <div className="text-center py-12 bg-white border border-gray-200 rounded-lg">
          <p className="text-gray-500 mb-4">No sets have been created yet.</p>
          <Link
            href="/admin"
            className="text-blue-600 hover:text-blue-800 underline text-sm"
          >
            Go to Admin to create one
          </Link>
        </div>
      ) : (
        <div className="space-y-2">
          {sets.map((set) => (
            <Link
              key={set.id}
              href={`/set/${set.id}`}
              className="block bg-white border border-gray-200 rounded-lg px-5 py-4 hover:border-blue-300 hover:shadow-sm transition-all"
            >
              <span className="font-medium text-gray-900">{set.name}</span>
              <span className="text-sm text-gray-500 ml-2">
                ({set.block_count} block{set.block_count !== 1 ? "s" : ""})
              </span>
            </Link>
          ))}
        </div>
      )}

      <div className="mt-8 text-center">
        <Link
          href="/admin"
          className="text-sm text-gray-400 hover:text-gray-600"
        >
          Admin
        </Link>
      </div>
    </div>
  );
}
