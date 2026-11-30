import type { SQLiteDatabase } from 'expo-sqlite';

const DATABASE_VERSION = 1;

/**
 * Runs once when the database opens (SQLiteProvider onInit).
 * Add new migrations as `if (version === N) { ...; version = N + 1; }` blocks.
 */
export async function migrateDbIfNeeded(db: SQLiteDatabase): Promise<void> {
  const row = await db.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  let version = row?.user_version ?? 0;
  if (version >= DATABASE_VERSION) return;

  if (version === 0) {
    await db.execAsync(`
      PRAGMA journal_mode = 'wal';

      CREATE TABLE IF NOT EXISTS problem_progress (
        slug            TEXT PRIMARY KEY NOT NULL,
        status          TEXT NOT NULL,
        stage           INTEGER NOT NULL DEFAULT 0,
        next_review_at  TEXT,
        notes           TEXT NOT NULL DEFAULT '',
        first_solved_at TEXT,
        updated_at      TEXT NOT NULL
      );
      CREATE INDEX IF NOT EXISTS idx_progress_status ON problem_progress(status);
      CREATE INDEX IF NOT EXISTS idx_progress_review ON problem_progress(next_review_at);

      CREATE TABLE IF NOT EXISTS attempts (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        slug        TEXT NOT NULL,
        started_at  TEXT NOT NULL,
        minutes     INTEGER NOT NULL,
        outcome     TEXT NOT NULL,
        is_review   INTEGER NOT NULL DEFAULT 0,
        key_trick   TEXT NOT NULL DEFAULT '',
        mistake     TEXT NOT NULL DEFAULT '',
        complexity  TEXT NOT NULL DEFAULT ''
      );
      CREATE INDEX IF NOT EXISTS idx_attempts_slug ON attempts(slug);
      CREATE INDEX IF NOT EXISTS idx_attempts_started ON attempts(started_at);

      CREATE TABLE IF NOT EXISTS mocks (
        id            INTEGER PRIMARY KEY AUTOINCREMENT,
        date          TEXT NOT NULL,
        problems      TEXT NOT NULL DEFAULT '',
        understanding INTEGER NOT NULL DEFAULT 0,
        approach      INTEGER NOT NULL DEFAULT 0,
        code          INTEGER NOT NULL DEFAULT 0,
        testing       INTEGER NOT NULL DEFAULT 0,
        communication INTEGER NOT NULL DEFAULT 0,
        time_mgmt     INTEGER NOT NULL DEFAULT 0,
        notes         TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS contests (
        id     INTEGER PRIMARY KEY AUTOINCREMENT,
        date   TEXT NOT NULL,
        name   TEXT NOT NULL,
        solved TEXT NOT NULL DEFAULT '',
        rank   INTEGER,
        notes  TEXT NOT NULL DEFAULT ''
      );

      CREATE TABLE IF NOT EXISTS week_milestones (
        week    INTEGER PRIMARY KEY NOT NULL,
        done_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS checklist_items (
        id      TEXT PRIMARY KEY NOT NULL,
        done_at TEXT NOT NULL
      );

      CREATE TABLE IF NOT EXISTS settings (
        key   TEXT PRIMARY KEY NOT NULL,
        value TEXT NOT NULL
      );
    `);
    version = 1;
  }

  await db.execAsync(`PRAGMA user_version = ${DATABASE_VERSION}`);
}
