import { NextResponse } from "next/server";
import { getDb, initDb } from "@/lib/db";
import { parseBlocks } from "@/lib/parseBlocks";

export async function GET() {
  try {
    await initDb();
    const db = getDb();
    const result = await db.execute(
      `SELECT s.id, s.name, s.created_at, COUNT(b.id) as block_count
       FROM sets s
       LEFT JOIN blocks b ON b.set_id = s.id
       GROUP BY s.id
       ORDER BY s.created_at DESC`
    );
    return NextResponse.json({ sets: result.rows });
  } catch (error) {
    console.error("GET /api/sets error:", error);
    return NextResponse.json({ error: "Failed to fetch sets" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, rawText } = await request.json();

    if (!name || !rawText) {
      return NextResponse.json(
        { error: "Name and text are required" },
        { status: 400 }
      );
    }

    const blocks = parseBlocks(rawText);
    if (blocks.length === 0) {
      return NextResponse.json(
        { error: "No blocks could be parsed from the text" },
        { status: 400 }
      );
    }

    await initDb();
    const db = getDb();

    const setResult = await db.execute({
      sql: "INSERT INTO sets (name) VALUES (?)",
      args: [name],
    });
    const setId = Number(setResult.lastInsertRowid);

    for (const block of blocks) {
      await db.execute({
        sql: "INSERT INTO blocks (set_id, type, content, display_order) VALUES (?, ?, ?, ?)",
        args: [setId, block.type, block.content, block.display_order],
      });
    }

    return NextResponse.json({ id: setId, name, blockCount: blocks.length });
  } catch (error) {
    console.error("POST /api/sets error:", error);
    return NextResponse.json({ error: "Failed to create set" }, { status: 500 });
  }
}
