import Database from "better-sqlite3";
import path from "path";

const DB_PATH = path.join(process.cwd(), "snippet-sort.db");

function createDb(): Database.Database {
  const db = new Database(DB_PATH);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");

  db.exec(`
    CREATE TABLE IF NOT EXISTS sets (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      created_at TEXT DEFAULT (datetime('now'))
    );

    CREATE TABLE IF NOT EXISTS blocks (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      set_id INTEGER NOT NULL,
      type TEXT NOT NULL,
      content TEXT NOT NULL,
      display_order INTEGER NOT NULL DEFAULT 0,
      FOREIGN KEY (set_id) REFERENCES sets(id) ON DELETE CASCADE
    );

    CREATE INDEX IF NOT EXISTS idx_blocks_set_id ON blocks(set_id);
  `);

  return db;
}

const globalWithDb = globalThis as typeof globalThis & { __db?: Database.Database };

function getDb(): Database.Database {
  if (!globalWithDb.__db) {
    globalWithDb.__db = createDb();
  }
  return globalWithDb.__db;
}

export default getDb;
