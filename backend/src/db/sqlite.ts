import Database from 'better-sqlite3'
import path from 'path';

const db: Database.Database = new Database(path.resolve(__dirname, 'opsflow.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS workflow_runs (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    workflow_name TEXT,
    status TEXT,
    logs TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );
`);

export default db;
