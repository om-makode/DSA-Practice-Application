export type Status = 'todo' | 'attempting' | 'revisit' | 'solved' | 'mastered';
export type Outcome = 'alone' | 'hint' | 'solution' | 'gave_up';

export const STATUSES: Status[] = ['todo', 'attempting', 'revisit', 'solved', 'mastered'];

export const STATUS_LABEL: Record<Status, string> = {
  todo: 'To Do',
  attempting: 'Attempting',
  revisit: 'Revisit',
  solved: 'Solved',
  mastered: 'Mastered',
};

export const STATUS_HELP: Record<Status, string> = {
  todo: 'Not attempted yet',
  attempting: 'Started, not finished',
  revisit: 'Solved with help: re-solve it',
  solved: 'Solved alone at least once',
  mastered: 'Passed the final (day 30) re-solve',
};

export const OUTCOME_LABEL: Record<Outcome, string> = {
  alone: 'Solved alone',
  hint: 'Needed a hint',
  solution: 'Saw the solution',
  gave_up: 'Gave up / stopped',
};

/** Days until each re-solve step: stage 1 = D3, stage 2 = D10, stage 3 = D30. */
export const REVIEW_DAYS = [3, 10, 30] as const;
export const STAGE_LABEL: Record<number, string> = { 1: 'D3', 2: 'D10', 3: 'D30' };

export interface Progress {
  slug: string;
  status: Status;
  /** 0 = nothing scheduled, 1–3 = waiting for the D3 / D10 / D30 re-solve. */
  stage: number;
  /** Date key of the next re-solve, or null. */
  nextReviewAt: string | null;
  notes: string;
  /** Date key of the first solve alone. */
  firstSolvedAt: string | null;
  updatedAt: string;
}

export interface Attempt {
  id: number;
  slug: string;
  startedAt: string; // ISO timestamp
  minutes: number;
  outcome: Outcome;
  isReview: boolean;
  keyTrick: string;
  mistake: string;
  complexity: string;
}

export interface Mock {
  id: number;
  date: string;
  problems: string;
  understanding: number;
  approach: number;
  code: number;
  testing: number;
  communication: number;
  timeMgmt: number;
  notes: string;
}

export const MOCK_SCORES = [
  ['understanding', 'Understanding'],
  ['approach', 'Approach'],
  ['code', 'Code quality'],
  ['testing', 'Testing / dry-run'],
  ['communication', 'Communication'],
  ['timeMgmt', 'Time management'],
] as const;

export type MockScoreKey = (typeof MOCK_SCORES)[number][0];

export interface Contest {
  id: number;
  date: string;
  name: string;
  solved: string; // e.g. "Q1,Q2"
  rank: number | null;
  notes: string;
}

export type Track = 'A' | 'B';
export type ThemeSetting = 'system' | 'light' | 'dark';

export interface Settings {
  track: Track;
  startDate: string | null;
  reminderEnabled: boolean;
  reminderTime: string; // "HH:MM"
  hintLock: boolean;
  showPremium: boolean;
  reviewNonCore: boolean;
  theme: ThemeSetting;
  lastBackupAt: string | null;
}

export const DEFAULT_SETTINGS: Settings = {
  track: 'A',
  startDate: null,
  reminderEnabled: false,
  reminderTime: '20:00',
  hintLock: true,
  showPremium: true,
  reviewNonCore: true,
  theme: 'system',
  lastBackupAt: null,
};

export function emptyProgress(slug: string, now: string): Progress {
  return { slug, status: 'todo', stage: 0, nextReviewAt: null, notes: '', firstSolvedAt: null, updatedAt: now };
}
