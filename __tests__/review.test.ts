import { emptyProgress, type Progress } from '../src/domain/models';
import { applyAttempt, applyManualStatus, isDue } from '../src/domain/review';

const NOW = '2026-12-01T10:00:00.000Z';
const core = { isCore: true, reviewNonCore: true };
const nonCore = { isCore: false, reviewNonCore: true };
const nonCoreNoReview = { isCore: false, reviewNonCore: false };
const fresh = (): Progress => emptyProgress('two-sum', NOW);

describe('applyAttempt: first attempts', () => {
  it('solved alone (core) → Solved, re-solve in 10 days', () => {
    const p = applyAttempt(fresh(), 'alone', '2026-12-01', core);
    expect(p).toMatchObject({ status: 'solved', stage: 2, nextReviewAt: '2026-12-11', firstSolvedAt: '2026-12-01' });
  });

  it('solved alone (non-core) → one day-30 review', () => {
    const p = applyAttempt(fresh(), 'alone', '2026-12-01', nonCore);
    expect(p).toMatchObject({ status: 'solved', stage: 3, nextReviewAt: '2026-12-31' });
  });

  it('solved alone (non-core, reviews off) → no review', () => {
    const p = applyAttempt(fresh(), 'alone', '2026-12-01', nonCoreNoReview);
    expect(p).toMatchObject({ status: 'solved', stage: 0, nextReviewAt: null });
  });

  it.each(['hint', 'solution'] as const)('%s → Revisit, re-solve in 3 days', (outcome) => {
    const p = applyAttempt(fresh(), outcome, '2026-12-01', core);
    expect(p).toMatchObject({ status: 'revisit', stage: 1, nextReviewAt: '2026-12-04', firstSolvedAt: null });
  });

  it('gave up on a new problem → Attempting', () => {
    const p = applyAttempt(fresh(), 'gave_up', '2026-12-01', core);
    expect(p).toMatchObject({ status: 'attempting', stage: 0, nextReviewAt: null });
  });
});

describe('applyAttempt: re-solve schedule', () => {
  it('Revisit → D3 → D10 → D30 → Mastered when every due re-solve passes', () => {
    let p = applyAttempt(fresh(), 'hint', '2026-12-01', core); // D3 due 12-04
    p = applyAttempt(p, 'alone', '2026-12-04', core);
    expect(p).toMatchObject({ status: 'solved', stage: 2, nextReviewAt: '2026-12-14' });
    p = applyAttempt(p, 'alone', '2026-12-14', core);
    expect(p).toMatchObject({ status: 'solved', stage: 3, nextReviewAt: '2027-01-13' });
    p = applyAttempt(p, 'alone', '2027-01-15', core); // late is fine
    expect(p).toMatchObject({ status: 'mastered', stage: 0, nextReviewAt: null });
  });

  it('a failed re-solve restarts at day 3', () => {
    let p = applyAttempt(fresh(), 'alone', '2026-12-01', core); // D10
    p = applyAttempt(p, 'solution', '2026-12-11', core);
    expect(p).toMatchObject({ status: 'revisit', stage: 1, nextReviewAt: '2026-12-14' });
  });

  it('giving up on a solved problem counts as a failed re-solve', () => {
    let p = applyAttempt(fresh(), 'alone', '2026-12-01', core);
    p = applyAttempt(p, 'gave_up', '2026-12-11', core);
    expect(p).toMatchObject({ status: 'revisit', stage: 1 });
  });

  it('an early re-solve keeps the schedule', () => {
    let p = applyAttempt(fresh(), 'alone', '2026-12-01', core); // due 12-11
    p = applyAttempt(p, 'alone', '2026-12-05', core);
    expect(p).toMatchObject({ status: 'solved', stage: 2, nextReviewAt: '2026-12-11' });
  });

  it('an early success on a Revisit problem marks it Solved but keeps the due date', () => {
    let p = applyAttempt(fresh(), 'hint', '2026-12-01', core); // due 12-04
    p = applyAttempt(p, 'alone', '2026-12-02', core);
    expect(p).toMatchObject({ status: 'solved', stage: 1, nextReviewAt: '2026-12-04' });
  });

  it('Mastered stays Mastered after another solve alone', () => {
    const p = applyAttempt({ ...fresh(), status: 'mastered', firstSolvedAt: '2026-11-01' }, 'alone', '2026-12-01', core);
    expect(p.status).toBe('mastered');
  });

  it('keeps the first solve date', () => {
    let p = applyAttempt(fresh(), 'alone', '2026-12-01', core);
    p = applyAttempt(p, 'alone', '2026-12-11', core);
    expect(p.firstSolvedAt).toBe('2026-12-01');
  });
});

describe('isDue', () => {
  it('is due on and after the date', () => {
    const p = applyAttempt(fresh(), 'hint', '2026-12-01', core);
    expect(isDue(p, '2026-12-03')).toBe(false);
    expect(isDue(p, '2026-12-04')).toBe(true);
    expect(isDue(p, '2026-12-20')).toBe(true);
    expect(isDue(undefined, '2026-12-20')).toBe(false);
  });
});

describe('applyManualStatus', () => {
  it('To Do clears the schedule', () => {
    const p = applyManualStatus(applyAttempt(fresh(), 'hint', '2026-12-01', core), 'todo', '2026-12-02', core);
    expect(p).toMatchObject({ status: 'todo', stage: 0, nextReviewAt: null });
  });

  it('Solved by hand schedules like a first solve alone', () => {
    const p = applyManualStatus(fresh(), 'solved', '2026-12-01', core);
    expect(p).toMatchObject({ status: 'solved', stage: 2, nextReviewAt: '2026-12-11', firstSolvedAt: '2026-12-01' });
  });

  it('Revisit by hand schedules day 3', () => {
    const p = applyManualStatus(fresh(), 'revisit', '2026-12-01', core);
    expect(p).toMatchObject({ status: 'revisit', stage: 1, nextReviewAt: '2026-12-04' });
  });

  it('Mastered by hand clears the schedule', () => {
    const p = applyManualStatus(applyAttempt(fresh(), 'alone', '2026-12-01', core), 'mastered', '2026-12-02', core);
    expect(p).toMatchObject({ status: 'mastered', stage: 0, nextReviewAt: null });
  });
});
