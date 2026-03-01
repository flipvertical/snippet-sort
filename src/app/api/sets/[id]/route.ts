import { NextResponse } from "next/server";
import { getDb, initDb } from "@/lib/db";
import { parseBlocks } from "@/lib/parseBlocks";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await initDb();
    const db = getDb();
    const setResult = await db.execute({
      sql: "SELECT * FROM sets WHERE id = ?",
      args: [Number(params.id)],
    });
    if (setResult.rows.length === 0) {
      return NextResponse.json({ error: "Set not found" }, { status: 404 });
    }
    const blocksResult = await db.execute({
      sql: "SELECT * FROM blocks WHERE set_id = ? ORDER BY display_order",
      args: [Number(params.id)],
    });
    return NextResponse.json({ set: setResult.rows[0], blocks: blocksResult.rows });
  } catch (error) {
    console.error("GET /api/sets/[id] error:", error);
    return NextResponse.json({ error: "Failed to fetch set" }, { status: 500 });
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const { name, rawText } = await request.json();
    const setId = Number(params.id);

    await initDb();
    const db = getDb();

    const existing = await db.execute({
      sql: "SELECT * FROM sets WHERE id = ?",
      args: [setId],
    });
    if (existing.rows.length === 0) {
      return NextResponse.json({ error: "Set not found" }, { status: 404 });
    }

    if (name) {
      await db.execute({
        sql: "UPDATE sets SET name = ? WHERE id = ?",
        args: [name, setId],
      });
    }
    if (rawText) {
      const blocks = parseBlocks(rawText);
      await db.execute({
        sql: "DELETE FROM blocks WHERE set_id = ?",
        args: [setId],
      });
      for (const block of blocks) {
        await db.execute({
          sql: "INSERT INTO blocks (set_id, type, content, display_order) VALUES (?, ?, ?, ?)",
          args: [setId, block.type, block.content, block.display_order],
        });
      }
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("PUT /api/sets/[id] error:", error);
    return NextResponse.json({ error: "Failed to update set" }, { status: 500 });
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await initDb();
    const db = getDb();
    await db.execute({
      sql: "DELETE FROM sets WHERE id = ?",
      args: [Number(params.id)],
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/sets/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete set" }, { status: 500 });
  }
}
