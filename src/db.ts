import Database from "better-sqlite3";
import path from "path";

// База данных будет лежать в корне папки backend
const dbPath = path.resolve(__dirname, "../onboarding.db");
const db = new Database(dbPath);

// Включаем WAL-режим для лучшей производительности
db.pragma("journal_mode = WAL");

// Создаем таблицу, если её нет
db.exec(`
  CREATE TABLE IF NOT EXISTS progress (
    user_id TEXT PRIMARY KEY,
    snapshot TEXT NOT NULL,
    updated_at INTEGER NOT NULL
  )
`);

export default db;
