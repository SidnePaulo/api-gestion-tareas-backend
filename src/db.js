const path = require('path');
const fs = require('fs');
const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

let db;

async function getDb() {
  if (!db) {
    const filename = process.env.DB_PATH || path.join(__dirname, '..', 'data', 'tasks.sqlite');
    fs.mkdirSync(path.dirname(filename), { recursive: true });

    db = await open({
      filename,
      driver: sqlite3.Database,
    });

    await db.exec(`
      CREATE TABLE IF NOT EXISTS tasks (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        priority TEXT NOT NULL CHECK (priority IN ('low', 'medium', 'high')),
        status TEXT NOT NULL CHECK (status IN ('pending', 'in_progress', 'done')),
        assigned_user TEXT NOT NULL,
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )
    `);
  }

  return db;
}

async function closeDb() {
  if (db) {
    await db.close();
    db = undefined;
  }
}

module.exports = { getDb, closeDb };
