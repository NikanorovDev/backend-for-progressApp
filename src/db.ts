import Database from "better-sqlite3";
import path from "path";

const dbPath = path.resolve(__dirname, "../onboarding.db");
const db = new Database(dbPath);

db.pragma("journal_mode = WAL");

db.exec(`
  CREATE TABLE IF NOT EXISTS progress (
    user_id TEXT PRIMARY KEY,
    snapshot TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )
`);

export default db;
