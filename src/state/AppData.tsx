import { useSQLiteContext } from 'expo-sqlite';
import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { AppState } from 'react-native';

import { getProblem } from '@/content';
import * as repo from '@/db/repo';
import { type BackupData, buildBackup } from '@/domain/backup';
import { toDateKey } from '@/domain/dates';
import {
  type Attempt,
  type Contest,
  emptyProgress,
  type Mock,
  type Outcome,
  type Progress,
  type Settings,
  DEFAULT_SETTINGS,
  type Status,
} from '@/domain/models';
import { applyAttempt, applyManualStatus, isDue } from '@/domain/review';
import { groupAttemptsBySlug, type ProgressMap } from '@/domain/stats';
import { configureNotificationHandler, scheduleReminders } from '@/notifications/reminders';

export interface AttemptInput {
  minutes: number;
  outcome: Outcome;
  keyTrick: string;
  mistake: string;
  complexity: string;
}

interface TimerState {
  startedAt: number | null; // epoch ms when running
  elapsedMs: number; // time collected before the current run
}

interface AppDataValue {
  ready: boolean;
  today: string;
  progress: ProgressMap;
  attempts: Attempt[];
  attemptsBySlug: Map<string, Attempt[]>;
  mocks: Mock[];
  contests: Contest[];
  milestones: Set<number>;
  checklist: Set<string>;
  settings: Settings;

  setStatus: (slug: string, status: Status) => Promise<void>;
  logAttempt: (slug: string, input: AttemptInput) => Promise<Progress>;
  deleteAttempt: (id: number) => Promise<void>;
  saveNotes: (slug: string, notes: string) => Promise<void>;
  toggleMilestone: (week: number) => Promise<void>;
  toggleChecklist: (id: string) => Promise<void>;
  addMock: (m: Omit<Mock, 'id'>) => Promise<void>;
  deleteMock: (id: number) => Promise<void>;
  addContest: (c: Omit<Contest, 'id'>) => Promise<void>;
  deleteContest: (id: number) => Promise<void>;
  updateSettings: (partial: Partial<Settings>) => Promise<void>;
  exportBackup: () => BackupData;
  importBackup: (data: BackupData) => Promise<void>;

  timers: Map<string, TimerState>;
  startTimer: (slug: string) => void;
  pauseTimer: (slug: string) => void;
  resetTimer: (slug: string) => void;
}

const AppDataContext = createContext<AppDataValue | null>(null);

export function timerElapsedMs(t: TimerState | undefined): number {
  if (!t) return 0;
  return t.elapsedMs + (t.startedAt ? Date.now() - t.startedAt : 0);
}

export function AppDataProvider({ children }: { children: ReactNode }) {
  const db = useSQLiteContext();
  const [ready, setReady] = useState(false);
  const [today, setToday] = useState(() => toDateKey(new Date()));
  const [progress, setProgress] = useState<ProgressMap>(new Map());
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [mocks, setMocks] = useState<Mock[]>([]);
  const [contests, setContests] = useState<Contest[]>([]);
  const [milestones, setMilestones] = useState<Set<number>>(new Set());
  const [checklist, setChecklist] = useState<Set<string>>(new Set());
  const [settings, setSettings] = useState<Settings>(DEFAULT_SETTINGS);
  const [timers, setTimers] = useState<Map<string, TimerState>>(new Map());

  // Latest values for callbacks, so they never read stale state.
  const progressRef = useRef(progress);
  const settingsRef = useRef(settings);
  const todayRef = useRef(today);
  useEffect(() => {
    progressRef.current = progress;
    settingsRef.current = settings;
    todayRef.current = today;
  }, [progress, settings, today]);

  const applySnapshot = useCallback((snap: repo.DbSnapshot) => {
    setProgress(new Map(snap.progress.map((p) => [p.slug, p])));
    setAttempts(snap.attempts);
    setMocks(snap.mocks);
    setContests(snap.contests);
    setMilestones(new Set(snap.milestones));
    setChecklist(new Set(snap.checklist));
    setSettings(snap.settings);
  }, []);

  const reload = useCallback(async () => {
    const snap = await repo.loadAll(db);
    applySnapshot(snap);
  }, [db, applySnapshot]);

  useEffect(() => {
    let cancelled = false;
    configureNotificationHandler();
    repo
      .loadAll(db)
      .then((snap) => {
        if (!cancelled) applySnapshot(snap);
      })
      .catch((e) => console.error('Failed to load data', e))
      .finally(() => {
        if (!cancelled) setReady(true);
      });
    return () => {
      cancelled = true;
    };
  }, [db, applySnapshot]);

  // Keep "today" correct when the app comes back after midnight.
  useEffect(() => {
    const sub = AppState.addEventListener('change', (state) => {
      if (state === 'active') setToday(toDateKey(new Date()));
    });
    return () => sub.remove();
  }, []);

  // Re-schedule the next 7 days of reminders when anything relevant changes.
  useEffect(() => {
    if (!ready) return;
    const handle = setTimeout(() => {
      scheduleReminders({
        enabled: settings.reminderEnabled,
        time: settings.reminderTime,
        today,
        progress: progress.values(),
      });
    }, 1500);
    return () => clearTimeout(handle);
  }, [ready, progress, settings.reminderEnabled, settings.reminderTime, today]);

  const putProgress = useCallback(
    async (next: Progress) => {
      await repo.upsertProgress(db, next);
      progressRef.current = new Map(progressRef.current).set(next.slug, next);
      setProgress((prev) => new Map(prev).set(next.slug, next));
    },
    [db],
  );

  const reviewOptions = useCallback(
    (slug: string) => ({
      isCore: getProblem(slug)?.core ?? false,
      reviewNonCore: settingsRef.current.reviewNonCore,
    }),
    [],
  );

  const currentProgress = useCallback(
    (slug: string, nowIso: string) => progressRef.current.get(slug) ?? emptyProgress(slug, nowIso),
    [],
  );

  const setStatus = useCallback(
    async (slug: string, status: Status) => {
      const nowIso = new Date().toISOString();
      const next = applyManualStatus(currentProgress(slug, nowIso), status, todayRef.current, reviewOptions(slug));
      await putProgress({ ...next, updatedAt: nowIso });
    },
    [currentProgress, putProgress, reviewOptions],
  );

  const logAttempt = useCallback(
    async (slug: string, input: AttemptInput) => {
      const nowIso = new Date().toISOString();
      const day = todayRef.current;
      const current = currentProgress(slug, nowIso);
      const isReview = isDue(current, day);
      const next = { ...applyAttempt(current, input.outcome, day, reviewOptions(slug)), updatedAt: nowIso };
      const attempt: Omit<Attempt, 'id'> = { slug, startedAt: nowIso, isReview, ...input };
      const id = await repo.insertAttempt(db, attempt);
      await putProgress(next);
      setAttempts((prev) => [{ ...attempt, id }, ...prev]);
      return next;
    },
    [currentProgress, db, putProgress, reviewOptions],
  );

  const deleteAttempt = useCallback(
    async (id: number) => {
      await repo.deleteAttempt(db, id);
      setAttempts((prev) => prev.filter((a) => a.id !== id));
    },
    [db],
  );

  const saveNotes = useCallback(
    async (slug: string, notes: string) => {
      const nowIso = new Date().toISOString();
      const current = currentProgress(slug, nowIso);
      if (current.notes === notes) return;
      await putProgress({ ...current, notes, updatedAt: nowIso });
    },
    [currentProgress, putProgress],
  );

  const toggleMilestone = useCallback(
    async (week: number) => {
      const done = !milestones.has(week);
      await repo.setMilestone(db, week, done);
      setMilestones((prev) => {
        const next = new Set(prev);
        if (done) next.add(week);
        else next.delete(week);
        return next;
      });
    },
    [db, milestones],
  );

  const toggleChecklist = useCallback(
    async (id: string) => {
      const done = !checklist.has(id);
      await repo.setChecklistItem(db, id, done);
      setChecklist((prev) => {
        const next = new Set(prev);
        if (done) next.add(id);
        else next.delete(id);
        return next;
      });
    },
    [db, checklist],
  );

  const addMock = useCallback(
    async (m: Omit<Mock, 'id'>) => {
      const id = await repo.insertMock(db, m);
      setMocks((prev) => [{ ...m, id }, ...prev].sort((a, b) => b.date.localeCompare(a.date)));
    },
    [db],
  );

  const deleteMock = useCallback(
    async (id: number) => {
      await repo.deleteMock(db, id);
      setMocks((prev) => prev.filter((m) => m.id !== id));
    },
    [db],
  );

  const addContest = useCallback(
    async (c: Omit<Contest, 'id'>) => {
      const id = await repo.insertContest(db, c);
      setContests((prev) => [{ ...c, id }, ...prev].sort((a, b) => b.date.localeCompare(a.date)));
    },
    [db],
  );

  const deleteContest = useCallback(
    async (id: number) => {
      await repo.deleteContest(db, id);
      setContests((prev) => prev.filter((c) => c.id !== id));
    },
    [db],
  );

  const updateSettings = useCallback(
    async (partial: Partial<Settings>) => {
      await repo.saveSettings(db, partial);
      setSettings((prev) => ({ ...prev, ...partial }));
    },
    [db],
  );

  const exportBackup = useCallback(
    () =>
      buildBackup(
        {
          progress: [...progress.values()],
          attempts,
          mocks,
          contests,
          milestones: [...milestones],
          checklist: [...checklist],
          settings,
        },
        new Date(),
      ),
    [progress, attempts, mocks, contests, milestones, checklist, settings],
  );

  const importBackup = useCallback(
    async (data: BackupData) => {
      await repo.replaceAll(db, data);
      await reload();
    },
    [db, reload],
  );

  const startTimer = useCallback((slug: string) => {
    setTimers((prev) => {
      const t = prev.get(slug) ?? { startedAt: null, elapsedMs: 0 };
      if (t.startedAt) return prev;
      return new Map(prev).set(slug, { ...t, startedAt: Date.now() });
    });
  }, []);

  const pauseTimer = useCallback((slug: string) => {
    setTimers((prev) => {
      const t = prev.get(slug);
      if (!t?.startedAt) return prev;
      return new Map(prev).set(slug, { startedAt: null, elapsedMs: timerElapsedMs(t) });
    });
  }, []);

  const resetTimer = useCallback((slug: string) => {
    setTimers((prev) => {
      if (!prev.has(slug)) return prev;
      const next = new Map(prev);
      next.delete(slug);
      return next;
    });
  }, []);

  const attemptsBySlug = useMemo(() => groupAttemptsBySlug(attempts), [attempts]);

  const value: AppDataValue = {
    ready,
    today,
    progress,
    attempts,
    attemptsBySlug,
    mocks,
    contests,
    milestones,
    checklist,
    settings,
    setStatus,
    logAttempt,
    deleteAttempt,
    saveNotes,
    toggleMilestone,
    toggleChecklist,
    addMock,
    deleteMock,
    addContest,
    deleteContest,
    updateSettings,
    exportBackup,
    importBackup,
    timers,
    startTimer,
    pauseTimer,
    resetTimer,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData(): AppDataValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used inside AppDataProvider');
  return ctx;
}
