import type { SQLiteDatabase } from 'expo-sqlite';

export const DATABASE_NAME = 'kulay-cart.db';

// Bump this when you change the schema.
const DATABASE_VERSION = 1;

export async function migrateDbIfNeeded(db: SQLiteDatabase) {
  const result = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let currentVersion = result?.user_version ?? 0;

  if (currentVersion >= DATABASE_VERSION) return;

  // v0 -> v1: first run, create the table
  if (currentVersion === 0) {
    await db.execAsync(`
      PRAGMA journal_mode = 'wal';
      CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY NOT NULL,
        product_name TEXT NOT NULL,
        description TEXT NOT NULL,
        price REAL NOT NULL
      );
    `);
    currentVersion = 1;
  }

  // Future migrations go here as: if (currentVersion === 1) { ... }

  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}