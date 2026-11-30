import { addDays, diffDays } from './dates';
import type { Track } from './models';

export const TOTAL_WEEKS = 24;
/** Track B (intensive) covers the 24 weeks of content in ~15 calendar weeks. */
export const TRACK_B_SPEED = 24 / 15;

const speedOf = (track: Track) => (track === 'A' ? 1 : TRACK_B_SPEED);

/**
 * Which content week of the plan you are in.
 * null = no start date, 0 = start date in the future, >24 = plan finished (maintenance).
 */
export function currentPlanWeek(startDate: string | null, track: Track, today: string): number | null {
  if (!startDate) return null;
  const days = diffDays(startDate, today);
  if (days < 0) return 0;
  return Math.floor((days / 7) * speedOf(track)) + 1;
}

/** Calendar dates during which a content week is scheduled. */
export function weekDateRange(startDate: string, track: Track, week: number): { start: string; end: string } {
  const speed = speedOf(track);
  const startDay = Math.ceil(((week - 1) * 7) / speed);
  const endDay = Math.ceil((week * 7) / speed) - 1;
  return { start: addDays(startDate, startDay), end: addDays(startDate, endDay) };
}

/** 1-based month of the plan (30-day months). */
export function currentPlanMonth(startDate: string | null, today: string): number | null {
  if (!startDate) return null;
  const days = diffDays(startDate, today);
  if (days < 0) return 0;
  return Math.floor(days / 30) + 1;
}

export function monthEnd(startDate: string, month: number): string {
  return addDays(startDate, month * 30 - 1);
}
