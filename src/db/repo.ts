import type { SQLiteDatabase } from 'expo-sqlite';

import type { BackupData } from '@/domain/backup';
import type { Attempt, Contest, Mock, Progress, Settings } from '@/domain/models';
import { DEFAULT_SETTINGS } from '@/domain/models';

// ---------- row types ----------
interface ProgressRow {
  slug: string;
  status: Progress['status'];
  stage: number;
  next_review_at: string | null;
  notes: string;
  first_solved_at: string | null;
  updated_at: string;
}

interface AttemptRow {
  id: number;
  slug: string;
  started_at: string;
  minutes: number;
  outcome: Attempt['outcome'];
  is_review: number;
  key_trick: string;
  mistake: string;
  complexity: string;
}

interface MockRow {
  id: number;
  date: string;
  problems: string;
  understanding: number;
  approach: number;
  code: number;
  testing: number;
  communication: number;
  time_mgmt: number;
  notes: string;
}

const toProgress = (r: ProgressRow): Progress => ({
  slug: r.slug,
  status: r.status,
  stage: r.stage,
  nextReviewAt: r.next_review_at,
  notes: r.notes,
  firstSolvedAt: r.first_solved_at,
  updatedAt: r.updated_at,
});

const toAttempt = (r: AttemptRow): Attempt => ({
  id: r.id,
  slug: r.slug,
  startedAt: r.started_at,
  minutes: r.minutes,
  outcome: r.outcome,
  isReview: r.is_review === 1,
  keyTrick: r.key_trick,
  mistake: r.mistake,
  complexity: r.complexity,
});

const toMock = (r: MockRow): Mock => ({
  id: r.id,
  date: r.date,
  problems: r.problems,
  understanding: r.understanding,
  approach: r.approach,
  code: r.code,
  testing: r.testing,
  communication: r.communication,
  timeMgmt: r.time_mgmt,
  notes: r.notes,
});

// ---------- load everything ----------
export interface DbSnapshot {
  progress: Progress[];
  attempts: Attempt[];
  mocks: Mock[];
  contests: Contest[];
  milestones: number[];
  checklist: string[];
  settings: Settings;
}

export async function loadAll(db: SQLiteDatabase): Promise<DbSnapshot> {
  const [progress, attempts, mocks, contests, milestones, checklist, settingsRows] = await Promise.all([
    db.getAllAsync<ProgressRow>('SELECT * FROM problem_progress'),
    db.getAllAsync<AttemptRow>('SELECT * FROM attempts ORDER BY started_at DESC'),
    db.getAllAsync<MockRow>('SELECT * FROM mocks ORDER BY date DESC, id DESC'),
    db.getAllAsync<Contest>('SELECT * FROM contests ORDER BY date DESC, id DESC'),
    db.getAllAsync<{ week: number }>('SELECT week FROM week_milestones'),
    db.getAllAsync<{ id: string }>('SELECT id FROM checklist_items'),
    db.getAllAsync<{ key: string; value: string }>('SELECT key, value FROM settings'),
  ]);

  const settings: Settings = { ...DEFAULT_SETTINGS };
  for (const { key, value } of settingsRows) {
    if (key in settings) {
      try {
        (settings as unknown as Record<string, unknown>)[key] = JSON.parse(value);
      } catch {
        // ignore a broken value and keep the default
      }
    }
  }

  return {
    progress: progress.map(toProgress),
    attempts: attempts.map(toAttempt),
    mocks: mocks.map(toMock),
    contests,
    milestones: milestones.map((m) => m.week),
    checklist: checklist.map((c) => c.id),
    settings,
  };
}

// ---------- progress ----------
export async function upsertProgress(db: SQLiteDatabase, p: Progress): Promise<void> {
  await db.runAsync(
    `INSERT INTO problem_progress (slug, status, stage, next_review_at, notes, first_solved_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(slug) DO UPDATE SET
       status = excluded.status, stage = excluded.stage, next_review_at = excluded.next_review_at,
       notes = excluded.notes, first_solved_at = excluded.first_solved_at, updated_at = excluded.updated_at`,
    p.slug,
    p.status,
    p.stage,
    p.nextReviewAt,
    p.notes,
    p.firstSolvedAt,
    p.updatedAt,
  );
}

// ---------- attempts ----------
export async function insertAttempt(db: SQLiteDatabase, a: Omit<Attempt, 'id'>): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO attempts (slug, started_at, minutes, outcome, is_review, key_trick, mistake, complexity)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
    a.slug,
    a.startedAt,
    a.minutes,
    a.outcome,
    a.isReview ? 1 : 0,
    a.keyTrick,
    a.mistake,
    a.complexity,
  );
  return result.lastInsertRowId;
}

export async function deleteAttempt(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM attempts WHERE id = ?', id);
}

// ---------- mocks & contests ----------
export async function insertMock(db: SQLiteDatabase, m: Omit<Mock, 'id'>): Promise<number> {
  const result = await db.runAsync(
    `INSERT INTO mocks (date, problems, understanding, approach, code, testing, communication, time_mgmt, notes)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    m.date,
    m.problems,
    m.understanding,
    m.approach,
    m.code,
    m.testing,
    m.communication,
    m.timeMgmt,
    m.notes,
  );
  return result.lastInsertRowId;
}

export async function deleteMock(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM mocks WHERE id = ?', id);
}

export async function insertContest(db: SQLiteDatabase, c: Omit<Contest, 'id'>): Promise<number> {
  const result = await db.runAsync(
    'INSERT INTO contests (date, name, solved, rank, notes) VALUES (?, ?, ?, ?, ?)',
    c.date,
    c.name,
    c.solved,
    c.rank,
    c.notes,
  );
  return result.lastInsertRowId;
}

export async function deleteContest(db: SQLiteDatabase, id: number): Promise<void> {
  await db.runAsync('DELETE FROM contests WHERE id = ?', id);
}

// ---------- milestones, checklist, settings ----------
export async function setMilestone(db: SQLiteDatabase, week: number, done: boolean): Promise<void> {
  if (done)
    await db.runAsync('INSERT OR REPLACE INTO week_milestones (week, done_at) VALUES (?, ?)', week, new Date().toISOString());
  else await db.runAsync('DELETE FROM week_milestones WHERE week = ?', week);
}

export async function setChecklistItem(db: SQLiteDatabase, id: string, done: boolean): Promise<void> {
  if (done)
    await db.runAsync('INSERT OR REPLACE INTO checklist_items (id, done_at) VALUES (?, ?)', id, new Date().toISOString());
  else await db.runAsync('DELETE FROM checklist_items WHERE id = ?', id);
}

export async function saveSettings(db: SQLiteDatabase, partial: Partial<Settings>): Promise<void> {
  await db.withTransactionAsync(async () => {
    for (const [key, value] of Object.entries(partial)) {
      await db.runAsync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', key, JSON.stringify(value));
    }
  });
}

// ---------- backup restore ----------
export async function replaceAll(db: SQLiteDatabase, data: BackupData): Promise<void> {
  await db.withTransactionAsync(async () => {
    await db.execAsync(`
      DELETE FROM problem_progress; DELETE FROM attempts; DELETE FROM mocks; DELETE FROM contests;
      DELETE FROM week_milestones; DELETE FROM checklist_items; DELETE FROM settings;
    `);
    for (const p of data.progress) await upsertProgress(db, p);
    for (const a of data.attempts) {
      await db.runAsync(
        `INSERT INTO attempts (id, slug, started_at, minutes, outcome, is_review, key_trick, mistake, complexity)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        a.id,
        a.slug,
        a.startedAt,
        a.minutes,
        a.outcome,
        a.isReview ? 1 : 0,
        a.keyTrick,
        a.mistake,
        a.complexity,
      );
    }
    for (const m of data.mocks) await insertMock(db, m);
    for (const c of data.contests) await insertContest(db, c);
    for (const w of data.milestones) await setMilestone(db, w, true);
    for (const id of data.checklist) await setChecklistItem(db, id, true);
    for (const [key, value] of Object.entries(data.settings)) {
      await db.runAsync('INSERT OR REPLACE INTO settings (key, value) VALUES (?, ?)', key, JSON.stringify(value));
    }
  });
}
