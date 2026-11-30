import type { Difficulty, Problem, Topic } from '../content/types';
import { addDays, dateKeyOf, diffDays, startOfWeek } from './dates';
import type { Attempt, Mock, Progress, Status } from './models';
import { MOCK_SCORES } from './models';
import { isDue } from './review';

export type ProgressMap = Map<string, Progress>;

export const statusOf = (progress: ProgressMap, slug: string): Status => progress.get(slug)?.status ?? 'todo';

/** Worked through at least once (alone or with help). */
export const isCompleted = (s: Status) => s === 'revisit' || s === 'solved' || s === 'mastered';
/** Solved alone. */
export const isSolvedAlone = (s: Status) => s === 'solved' || s === 'mastered';

export type StatusCounts = Record<Status, number>;

export function countStatuses(slugs: string[], progress: ProgressMap): StatusCounts {
  const counts: StatusCounts = { todo: 0, attempting: 0, revisit: 0, solved: 0, mastered: 0 };
  for (const slug of slugs) counts[statusOf(progress, slug)] += 1;
  return counts;
}

/** Date key of the first attempt that wasn't "gave up", per problem. */
export function firstCompletionDates(attempts: Attempt[]): Map<string, string> {
  const map = new Map<string, string>();
  for (const a of attempts) {
    if (a.outcome === 'gave_up') continue;
    const key = dateKeyOf(a.startedAt);
    const prev = map.get(a.slug);
    if (!prev || key < prev) map.set(a.slug, key);
  }
  return map;
}

export function countNewInRange(firstDates: Map<string, string>, start: string, end: string): number {
  let n = 0;
  for (const d of firstDates.values()) if (d >= start && d <= end) n += 1;
  return n;
}

export interface TopicStats {
  total: number;
  counts: StatusCounts;
  completed: number;
  coreTotal: number;
  coreCompleted: number;
  attempts: number;
  successRate: number | null; // solved-alone attempts ÷ all attempts
  avgMinutes: number | null; // average minutes of solved-alone attempts
}

export function topicStats(
  topic: Topic,
  problemsBySlug: (slug: string) => Problem | undefined,
  progress: ProgressMap,
  attemptsBySlug: Map<string, Attempt[]>,
): TopicStats {
  const counts = countStatuses(topic.problemSlugs, progress);
  let coreTotal = 0;
  let coreCompleted = 0;
  let attempts = 0;
  let alone = 0;
  let aloneMinutes = 0;
  for (const slug of topic.problemSlugs) {
    if (problemsBySlug(slug)?.core) {
      coreTotal += 1;
      if (isCompleted(statusOf(progress, slug))) coreCompleted += 1;
    }
    for (const a of attemptsBySlug.get(slug) ?? []) {
      attempts += 1;
      if (a.outcome === 'alone') {
        alone += 1;
        aloneMinutes += a.minutes;
      }
    }
  }
  return {
    total: topic.problemSlugs.length,
    counts,
    completed: counts.revisit + counts.solved + counts.mastered,
    coreTotal,
    coreCompleted,
    attempts,
    successRate: attempts ? alone / attempts : null,
    avgMinutes: alone ? aloneMinutes / alone : null,
  };
}

export function groupAttemptsBySlug(attempts: Attempt[]): Map<string, Attempt[]> {
  const map = new Map<string, Attempt[]>();
  for (const a of attempts) {
    const list = map.get(a.slug);
    if (list) list.push(a);
    else map.set(a.slug, [a]);
  }
  return map;
}

/** Topic with the lowest success rate among topics with at least `minAttempts` attempts. */
export function weakestTopicId(stats: Map<string, TopicStats>, minAttempts = 3): string | null {
  let best: string | null = null;
  let bestRate = Infinity;
  for (const [id, s] of stats) {
    if (s.attempts < minAttempts || s.successRate === null) continue;
    if (s.successRate < bestRate) {
      bestRate = s.successRate;
      best = id;
    }
  }
  return best;
}

export function avgMinutesByDifficulty(
  attempts: Attempt[],
  difficultyOf: (slug: string) => Difficulty | undefined,
  sinceKey?: string,
): Record<Difficulty, number | null> {
  const sum: Record<Difficulty, number> = { E: 0, M: 0, H: 0 };
  const n: Record<Difficulty, number> = { E: 0, M: 0, H: 0 };
  for (const a of attempts) {
    if (a.outcome !== 'alone') continue;
    if (sinceKey && dateKeyOf(a.startedAt) < sinceKey) continue;
    const d = difficultyOf(a.slug);
    if (!d) continue;
    sum[d] += a.minutes;
    n[d] += 1;
  }
  return {
    E: n.E ? sum.E / n.E : null,
    M: n.M ? sum.M / n.M : null,
    H: n.H ? sum.H / n.H : null,
  };
}

export interface WeekPoint {
  weekStart: string;
  attempts: number;
  alone: number;
  withHelp: number;
  avgMediumMinutes: number | null;
}

/** Last `weeks` calendar weeks (Monday start), oldest first. */
export function weeklySeries(
  attempts: Attempt[],
  difficultyOf: (slug: string) => Difficulty | undefined,
  today: string,
  weeks = 8,
): WeekPoint[] {
  const thisWeek = startOfWeek(today);
  const points: WeekPoint[] = [];
  for (let i = weeks - 1; i >= 0; i--) {
    points.push({ weekStart: addDays(thisWeek, -7 * i), attempts: 0, alone: 0, withHelp: 0, avgMediumMinutes: null });
  }
  const mediumSum = new Array(weeks).fill(0);
  const mediumN = new Array(weeks).fill(0);
  for (const a of attempts) {
    const idx = weeks - 1 - Math.floor(diffDays(startOfWeek(dateKeyOf(a.startedAt)), thisWeek) / 7);
    if (idx < 0 || idx >= weeks) continue;
    const p = points[idx];
    p.attempts += 1;
    if (a.outcome === 'alone') {
      p.alone += 1;
      if (difficultyOf(a.slug) === 'M') {
        mediumSum[idx] += a.minutes;
        mediumN[idx] += 1;
      }
    } else if (a.outcome === 'hint' || a.outcome === 'solution') {
      p.withHelp += 1;
    }
  }
  points.forEach((p, i) => {
    p.avgMediumMinutes = mediumN[i] ? mediumSum[i] / mediumN[i] : null;
  });
  return points;
}

/** Days in a row (ending today, or yesterday if nothing logged yet today) with at least one attempt. */
export function streak(attempts: Attempt[], today: string): number {
  const days = new Set(attempts.map((a) => dateKeyOf(a.startedAt)));
  let day = days.has(today) ? today : addDays(today, -1);
  let count = 0;
  while (days.has(day)) {
    count += 1;
    day = addDays(day, -1);
  }
  return count;
}

export interface HeatmapColumn {
  weekStart: string;
  days: { key: string; count: number; future: boolean }[];
}

export function heatmap(attempts: Attempt[], today: string, weeks = 26): HeatmapColumn[] {
  const counts = new Map<string, number>();
  for (const a of attempts) {
    const k = dateKeyOf(a.startedAt);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const thisWeek = startOfWeek(today);
  const columns: HeatmapColumn[] = [];
  for (let w = weeks - 1; w >= 0; w--) {
    const weekStart = addDays(thisWeek, -7 * w);
    const days = [];
    for (let d = 0; d < 7; d++) {
      const key = addDays(weekStart, d);
      days.push({ key, count: counts.get(key) ?? 0, future: key > today });
    }
    columns.push({ weekStart, days });
  }
  return columns;
}

/** Problems due for a re-solve (today or overdue), oldest due date first. */
export function dueSlugs(progress: ProgressMap, today: string): string[] {
  return [...progress.values()]
    .filter((p) => isDue(p, today))
    .sort((a, b) => (a.nextReviewAt ?? '').localeCompare(b.nextReviewAt ?? ''))
    .map((p) => p.slug);
}

/** Problems with a re-solve scheduled in the next `days` days (not yet due). */
export function upcomingReviews(progress: ProgressMap, today: string, days = 7): { date: string; count: number }[] {
  const result: { date: string; count: number }[] = [];
  for (let i = 1; i <= days; i++) {
    const date = addDays(today, i);
    let count = 0;
    for (const p of progress.values()) if (p.stage > 0 && p.nextReviewAt === date) count += 1;
    result.push({ date, count });
  }
  return result;
}

export function completedUpTo(
  firstDates: Map<string, string>,
  difficultyOf: (slug: string) => Difficulty | undefined,
  endKey: string,
): { total: number; mediums: number; hards: number } {
  let total = 0;
  let mediums = 0;
  let hards = 0;
  for (const [slug, d] of firstDates) {
    if (d > endKey) continue;
    total += 1;
    const diff = difficultyOf(slug);
    if (diff === 'M') mediums += 1;
    if (diff === 'H') hards += 1;
  }
  return { total, mediums, hards };
}

export function mockAverages(mocks: Mock[]): { key: string; label: string; avg: number | null }[] {
  return MOCK_SCORES.map(([key, label]) => {
    const values = mocks.map((m) => m[key]).filter((v) => v > 0);
    return { key, label, avg: values.length ? values.reduce((s, v) => s + v, 0) / values.length : null };
  });
}
