import { NextResponse } from "next/server";
import getDb from "@/lib/db";
import { parseBlocks } from "@/lib/parseBlocks";

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const db = getDb();
    const set = db.prepare("SELECT * FROM sets WHERE id = ?").get(Number(params.id));
    if (!set) {
      return NextResponse.json({ error: "Set not found" }, { status: 404 });
    }
    const blocks = db
      .prepare("SELECT * FROM blocks WHERE set_id = ? ORDER BY display_order")
      .all(Number(params.id));
    return NextResponse.json({ set, blocks });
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
    const db = getDb();

    const existing = db.prepare("SELECT * FROM sets WHERE id = ?").get(setId);
    if (!existing) {
      return NextResponse.json({ error: "Set not found" }, { status: 404 });
    }

    const updateName = db.prepare("UPDATE sets SET name = ? WHERE id = ?");
    const deleteBlocks = db.prepare("DELETE FROM blocks WHERE set_id = ?");
    const insertBlock = db.prepare(
      "INSERT INTO blocks (set_id, type, content, display_order) VALUES (?, ?, ?, ?)"
    );

    db.transaction(() => {
      if (name) updateName.run(name, setId);
      if (rawText) {
        const blocks = parseBlocks(rawText);
        deleteBlocks.run(setId);
        for (const block of blocks) {
          insertBlock.run(setId, block.type, block.content, block.display_order);
        }
      }
    })();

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
    const db = getDb();
    db.prepare("DELETE FROM sets WHERE id = ?").run(Number(params.id));
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("DELETE /api/sets/[id] error:", error);
    return NextResponse.json({ error: "Failed to delete set" }, { status: 500 });
  }
}
