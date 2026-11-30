import { addDays } from './dates';
import { type Outcome, type Progress, REVIEW_DAYS, type Status } from './models';

/**
 * Re-solve (spaced repetition) rules:
 *
 * - Solved WITH help (hint / solution)         → Revisit, re-solve on day 3, then 10, then 30
 * - First solve ALONE (core problem)          → Solved, re-solve on day 10, then 30
 * - First solve ALONE (non-core)              → Solved, one re-solve on day 30 (if enabled), else nothing
 * - A due re-solve passes (alone)             → next step; after the day-30 step → Mastered
 * - A re-solve fails (help needed / gave up)  → Revisit, schedule restarts at day 3
 * - Solving early (before the due date)       → counts as practice; schedule unchanged
 */

export interface ReviewOptions {
  isCore: boolean;
  reviewNonCore: boolean;
}

const schedule = (p: Progress, status: Status, stage: number, today: string): Progress => ({
  ...p,
  status,
  stage,
  nextReviewAt: stage > 0 ? addDays(today, REVIEW_DAYS[stage - 1]) : null,
});

export function isDue(p: Progress | undefined, today: string): boolean {
  return !!p && p.stage > 0 && !!p.nextReviewAt && p.nextReviewAt <= today;
}

export function applyAttempt(
  current: Progress,
  outcome: Outcome,
  today: string,
  options: ReviewOptions,
): Progress {
  const p: Progress = { ...current };
  const everSolved = p.status === 'revisit' || p.status === 'solved' || p.status === 'mastered';

  if (outcome === 'gave_up') {
    if (!everSolved) return { ...p, status: 'attempting' };
    // Giving up on a problem you had solved before counts as a failed re-solve.
    return schedule(p, 'revisit', 1, today);
  }

  if (outcome === 'hint' || outcome === 'solution') {
    return schedule(p, 'revisit', 1, today);
  }

  // outcome === 'alone'
  if (!p.firstSolvedAt) p.firstSolvedAt = today;

  if (p.status === 'mastered') return p;

  if (p.status === 'todo' || p.status === 'attempting') {
    if (options.isCore) return schedule(p, 'solved', 2, today);
    if (options.reviewNonCore) return schedule(p, 'solved', 3, today);
    return schedule(p, 'solved', 0, today);
  }

  // revisit or solved
  if (p.stage === 0) {
    // Nothing scheduled (e.g. non-core with reviews off, or set by hand): treat as a first solve.
    if (p.status === 'revisit') return schedule(p, 'solved', 2, today);
    return { ...p, status: 'solved' };
  }

  if (!isDue(p, today)) {
    // Early re-solve: good practice, but the schedule stays.
    return { ...p, status: 'solved' };
  }

  if (p.stage >= REVIEW_DAYS.length) {
    return { ...p, status: 'mastered', stage: 0, nextReviewAt: null };
  }
  return schedule(p, 'solved', p.stage + 1, today);
}

/** Status changed by hand from the status picker. */
export function applyManualStatus(current: Progress, status: Status, today: string, options: ReviewOptions): Progress {
  const p: Progress = { ...current };
  switch (status) {
    case 'todo':
      return { ...p, status, stage: 0, nextReviewAt: null };
    case 'attempting':
      return { ...p, status };
    case 'revisit':
      return schedule(p, 'revisit', 1, today);
    case 'solved': {
      const firstSolvedAt = p.firstSolvedAt ?? today;
      if (p.stage > 0) return { ...p, status, firstSolvedAt };
      const stage = options.isCore ? 2 : options.reviewNonCore ? 3 : 0;
      return { ...schedule(p, 'solved', stage, today), firstSolvedAt };
    }
    case 'mastered':
      return { ...p, status, stage: 0, nextReviewAt: null, firstSolvedAt: p.firstSolvedAt ?? today };
  }
}
