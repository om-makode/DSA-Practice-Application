import { buildBackup, BackupError, parseBackup } from '../src/domain/backup';
import { addDays, diffDays, isValidDateKey, isValidTime, startOfWeek } from '../src/domain/dates';
import { type Attempt, DEFAULT_SETTINGS } from '../src/domain/models';
import { currentPlanMonth, currentPlanWeek, weekDateRange } from '../src/domain/plan';
import { countNewInRange, firstCompletionDates, heatmap, streak, weeklySeries } from '../src/domain/stats';

// Local-noon timestamps so date keys don't shift with the test machine's time zone.
const at = (day: string) => new Date(`${day}T12:00:00`).toISOString();
const attempt = (id: number, slug: string, day: string, outcome: Attempt['outcome'] = 'alone', minutes = 20): Attempt => ({
  id,
  slug,
  startedAt: at(day),
  minutes,
  outcome,
  isReview: false,
  keyTrick: '',
  mistake: '',
  complexity: '',
});

describe('dates', () => {
  it('adds and diffs days across months', () => {
    expect(addDays('2026-12-30', 3)).toBe('2027-01-02');
    expect(diffDays('2026-12-30', '2027-01-02')).toBe(3);
  });
  it('finds Monday', () => {
    expect(startOfWeek('2026-12-03')).toBe('2026-11-30'); // Thursday → Monday
    expect(startOfWeek('2026-11-30')).toBe('2026-11-30');
    expect(startOfWeek('2026-12-06')).toBe('2026-11-30'); // Sunday
  });
  it('validates input', () => {
    expect(isValidDateKey('2026-02-30')).toBe(false);
    expect(isValidDateKey('2026-12-07')).toBe(true);
    expect(isValidTime('20:00')).toBe(true);
    expect(isValidTime('24:00')).toBe(false);
  });
});

describe('plan', () => {
  it('Track A: one plan week per calendar week', () => {
    expect(currentPlanWeek(null, 'A', '2026-12-01')).toBeNull();
    expect(currentPlanWeek('2026-12-07', 'A', '2026-12-01')).toBe(0);
    expect(currentPlanWeek('2026-12-07', 'A', '2026-12-07')).toBe(1);
    expect(currentPlanWeek('2026-12-07', 'A', '2026-12-13')).toBe(1);
    expect(currentPlanWeek('2026-12-07', 'A', '2026-12-14')).toBe(2);
    expect(weekDateRange('2026-12-07', 'A', 2)).toEqual({ start: '2026-12-14', end: '2026-12-20' });
  });

  it('Track B: faster, and week ranges match currentPlanWeek', () => {
    const start = '2026-12-07';
    for (let week = 1; week <= 24; week++) {
      const { start: s, end: e } = weekDateRange(start, 'B', week);
      expect(currentPlanWeek(start, 'B', s)).toBe(week);
      expect(currentPlanWeek(start, 'B', e)).toBe(week);
    }
    expect(currentPlanWeek(start, 'B', addDays(start, 15 * 7))).toBeGreaterThan(24);
  });

  it('months are 30 days', () => {
    expect(currentPlanMonth('2026-12-01', '2026-12-30')).toBe(1);
    expect(currentPlanMonth('2026-12-01', '2026-12-31')).toBe(2);
  });
});

describe('stats', () => {
  const attempts = [
    attempt(1, 'two-sum', '2026-11-28', 'gave_up'),
    attempt(2, 'two-sum', '2026-11-30', 'hint'),
    attempt(3, 'two-sum', '2026-12-03', 'alone'),
    attempt(4, '3sum', '2026-12-01', 'alone', 30),
    attempt(5, '3sum', '2026-12-02', 'alone', 25),
  ];

  it('first completion ignores give-ups', () => {
    const first = firstCompletionDates(attempts);
    expect(first.get('two-sum')).toBe('2026-11-30');
    expect(first.get('3sum')).toBe('2026-12-01');
    expect(countNewInRange(first, '2026-11-30', '2026-12-06')).toBe(2);
    expect(countNewInRange(first, '2026-12-01', '2026-12-06')).toBe(1);
  });

  it('streak counts consecutive days ending today or yesterday', () => {
    expect(streak(attempts, '2026-12-03')).toBe(4); // 11-30, 12-01, 12-02, 12-03
    expect(streak(attempts, '2026-12-04')).toBe(4);
    expect(streak(attempts, '2026-12-05')).toBe(0);
  });

  it('weekly series buckets by Monday weeks', () => {
    const difficulty = (slug: string) => (slug === '3sum' ? 'M' : 'E') as 'M' | 'E';
    const series = weeklySeries(attempts, difficulty, '2026-12-03', 2);
    expect(series.map((s) => s.weekStart)).toEqual(['2026-11-23', '2026-11-30']);
    expect(series[0].attempts).toBe(1);
    expect(series[1]).toMatchObject({ attempts: 4, alone: 3, withHelp: 1, avgMediumMinutes: 27.5 });
  });

  it('heatmap has 7 days per column and marks the future', () => {
    const cols = heatmap(attempts, '2026-12-03', 2);
    expect(cols).toHaveLength(2);
    expect(cols[1].days.find((d) => d.key === '2026-12-01')?.count).toBe(1);
    expect(cols[1].days.find((d) => d.key === '2026-12-05')?.future).toBe(true);
  });
});

describe('backup', () => {
  it('round-trips', () => {
    const data = buildBackup(
      {
        progress: [
          { slug: 'two-sum', status: 'solved', stage: 2, nextReviewAt: '2026-12-11', notes: 'x', firstSolvedAt: '2026-12-01', updatedAt: 'now' },
        ],
        attempts: [attempt(1, 'two-sum', '2026-12-01')],
        mocks: [],
        contests: [],
        milestones: [1, 2],
        checklist: ['week-0-setup-1'],
        settings: { ...DEFAULT_SETTINGS, startDate: '2026-12-07' },
      },
      new Date('2026-12-01T00:00:00Z'),
    );
    const parsed = parseBackup(JSON.stringify(data));
    expect(parsed.progress).toEqual(data.progress);
    expect(parsed.attempts).toEqual(data.attempts);
    expect(parsed.milestones).toEqual([1, 2]);
    expect(parsed.settings.startDate).toBe('2026-12-07');
  });

  it('rejects other files', () => {
    expect(() => parseBackup('not json')).toThrow(BackupError);
    expect(() => parseBackup('{"app":"other"}')).toThrow(BackupError);
  });

  it('drops invalid rows', () => {
    const parsed = parseBackup(
      JSON.stringify({ app: 'dsa-mastery-tracker', version: 1, progress: [{ slug: 'a', status: 'weird' }], attempts: [{}] }),
    );
    expect(parsed.progress).toHaveLength(0);
    expect(parsed.attempts).toHaveLength(0);
  });
});
