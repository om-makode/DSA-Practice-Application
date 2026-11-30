import type { Attempt, Contest, Mock, Progress, Settings } from './models';
import { DEFAULT_SETTINGS, STATUSES } from './models';

export const BACKUP_APP_ID = 'dsa-mastery-tracker';
export const BACKUP_VERSION = 1;

export interface BackupData {
  app: typeof BACKUP_APP_ID;
  version: number;
  exportedAt: string;
  progress: Progress[];
  attempts: Attempt[];
  mocks: Mock[];
  contests: Contest[];
  milestones: number[];
  checklist: string[];
  settings: Settings;
}

export function buildBackup(data: Omit<BackupData, 'app' | 'version' | 'exportedAt'>, now: Date): BackupData {
  return { app: BACKUP_APP_ID, version: BACKUP_VERSION, exportedAt: now.toISOString(), ...data };
}

export class BackupError extends Error {}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown, fallback = '') => (typeof v === 'string' ? v : fallback);
const num = (v: unknown, fallback = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : fallback);

/** Validates and normalises a parsed backup file. Throws BackupError with a readable message. */
export function parseBackup(text: string): BackupData {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new BackupError('This file is not valid JSON.');
  }
  if (!isObj(raw) || raw.app !== BACKUP_APP_ID) throw new BackupError('This is not a DSA Mastery Tracker backup.');
  if (num(raw.version) > BACKUP_VERSION)
    throw new BackupError('This backup was made by a newer version of the app. Update the app first.');

  const arr = (key: string) => (Array.isArray(raw[key]) ? (raw[key] as unknown[]) : []);

  const progress: Progress[] = arr('progress')
    .filter(isObj)
    .filter((p) => typeof p.slug === 'string' && STATUSES.includes(p.status as never))
    .map((p) => ({
      slug: str(p.slug),
      status: p.status as Progress['status'],
      stage: num(p.stage),
      nextReviewAt: typeof p.nextReviewAt === 'string' ? p.nextReviewAt : null,
      notes: str(p.notes),
      firstSolvedAt: typeof p.firstSolvedAt === 'string' ? p.firstSolvedAt : null,
      updatedAt: str(p.updatedAt, new Date().toISOString()),
    }));

  const outcomes = ['alone', 'hint', 'solution', 'gave_up'];
  const attempts: Attempt[] = arr('attempts')
    .filter(isObj)
    .filter((a) => typeof a.slug === 'string' && typeof a.startedAt === 'string' && outcomes.includes(str(a.outcome)))
    .map((a, i) => ({
      id: num(a.id, i + 1),
      slug: str(a.slug),
      startedAt: str(a.startedAt),
      minutes: num(a.minutes),
      outcome: a.outcome as Attempt['outcome'],
      isReview: a.isReview === true,
      keyTrick: str(a.keyTrick),
      mistake: str(a.mistake),
      complexity: str(a.complexity),
    }));

  const mocks: Mock[] = arr('mocks')
    .filter(isObj)
    .map((m, i) => ({
      id: num(m.id, i + 1),
      date: str(m.date),
      problems: str(m.problems),
      understanding: num(m.understanding),
      approach: num(m.approach),
      code: num(m.code),
      testing: num(m.testing),
      communication: num(m.communication),
      timeMgmt: num(m.timeMgmt),
      notes: str(m.notes),
    }));

  const contests: Contest[] = arr('contests')
    .filter(isObj)
    .map((c, i) => ({
      id: num(c.id, i + 1),
      date: str(c.date),
      name: str(c.name),
      solved: str(c.solved),
      rank: typeof c.rank === 'number' ? c.rank : null,
      notes: str(c.notes),
    }));

  const settings: Settings = { ...DEFAULT_SETTINGS, ...(isObj(raw.settings) ? (raw.settings as Partial<Settings>) : {}) };

  return {
    app: BACKUP_APP_ID,
    version: BACKUP_VERSION,
    exportedAt: str(raw.exportedAt),
    progress,
    attempts,
    mocks,
    contests,
    milestones: arr('milestones').filter((n): n is number => typeof n === 'number'),
    checklist: arr('checklist').filter((s): s is string => typeof s === 'string'),
    settings,
  };
}
