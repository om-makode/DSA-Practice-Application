/** Dates are stored as local "YYYY-MM-DD" keys (days) or ISO timestamps (attempts). */

const pad = (n: number) => String(n).padStart(2, '0');

export function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function fromDateKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function isValidDateKey(key: string): boolean {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(key)) return false;
  return toDateKey(fromDateKey(key)) === key;
}

export function addDays(key: string, days: number): string {
  const d = fromDateKey(key);
  d.setDate(d.getDate() + days);
  return toDateKey(d);
}

/** Whole days from a to b (b − a). */
export function diffDays(a: string, b: string): number {
  const ms = fromDateKey(b).getTime() - fromDateKey(a).getTime();
  return Math.round(ms / 86_400_000);
}

/** Local date key of an ISO timestamp. */
export function dateKeyOf(iso: string): string {
  return toDateKey(new Date(iso));
}

/** Monday of the week containing `key`. */
export function startOfWeek(key: string): string {
  const d = fromDateKey(key);
  const day = (d.getDay() + 6) % 7; // Monday = 0
  return addDays(key, -day);
}

export function formatDate(key: string): string {
  const d = fromDateKey(key);
  return d.toLocaleDateString(undefined, { day: 'numeric', month: 'short' });
}

export function formatRelative(key: string, today: string): string {
  const diff = diffDays(today, key);
  if (diff === 0) return 'today';
  if (diff === 1) return 'tomorrow';
  if (diff === -1) return 'yesterday';
  if (diff < 0) return `${-diff} days overdue`;
  return `in ${diff} days`;
}

export function isValidTime(value: string): boolean {
  const m = value.match(/^(\d{1,2}):(\d{2})$/);
  return !!m && Number(m[1]) < 24 && Number(m[2]) < 60;
}
