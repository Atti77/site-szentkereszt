import type { Repeat } from "@/lib/types";

// Calendar days are handled as YYYY-MM-DD strings and computed in UTC,
// so the visitor's time zone never shifts a date.

export function parseIsoDate(iso: string): Date {
  return new Date(`${iso}T00:00:00Z`);
}

export function toIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

export function addDays(iso: string, days: number): string {
  const date = parseIsoDate(iso);
  date.setUTCDate(date.getUTCDate() + days);
  return toIsoDate(date);
}

/** Moves by whole months and clamps the day (Jan 31 + 1 month = Feb 28). */
export function addMonths(iso: string, months: number): string {
  const [year, month, day] = iso.split("-").map(Number);
  const lastDay = new Date(Date.UTC(year, month + months, 0)).getUTCDate();
  return toIsoDate(new Date(Date.UTC(year, month - 1 + months, Math.min(day, lastDay))));
}

/** The first day of the event on or after `from`; null when it is already over. */
export function nextOccurrence(date: string, repeat: Repeat, from: string): string | null {
  if (date >= from) return date;
  if (repeat === 0) return null;
  if (repeat === 3) {
    const [year, month] = date.split("-").map(Number);
    const [fromYear, fromMonth] = from.split("-").map(Number);
    const months = (fromYear - year) * 12 + fromMonth - month;
    const next = addMonths(date, months);
    return next >= from ? next : addMonths(date, months + 1);
  }
  const period = repeat * 7;
  const daysPassed = (parseIsoDate(from).getTime() - parseIsoDate(date).getTime()) / 86_400_000;
  return addDays(date, Math.ceil(daysPassed / period) * period);
}

/** True when `target` falls on an occurrence of the event starting at `date`. */
export function isOccurrenceOf(date: string, repeat: Repeat, target: string): boolean {
  return nextOccurrence(date, repeat, target) === target;
}

/** Up to `count` upcoming occurrences on or after `from` (1 for one-time events). */
export function upcomingOccurrences(date: string, repeat: Repeat, from: string, count: number): string[] {
  const first = nextOccurrence(date, repeat, from);
  if (!first || count <= 0) return [];
  if (repeat === 0) return [first];
  if (repeat === 3) {
    const [year, month] = date.split("-").map(Number);
    const [firstYear, firstMonth] = first.split("-").map(Number);
    const startOffset = (firstYear - year) * 12 + firstMonth - month;
    return Array.from({ length: count }, (_, index) => addMonths(date, startOffset + index));
  }
  const period = repeat * 7;
  return Array.from({ length: count }, (_, index) => addDays(first, index * period));
}

/** The first occurrence on or after `from` that is not in `cancelledDates`. */
export function nextHeldOccurrence(
  date: string,
  repeat: Repeat,
  from: string,
  cancelledDates: ReadonlySet<string>,
): string | null {
  let candidate = nextOccurrence(date, repeat, from);
  if (!candidate) return null;
  if (repeat === 0) return cancelledDates.has(candidate) ? null : candidate;

  if (repeat === 3) {
    const [year, month] = date.split("-").map(Number);
    const [candYear, candMonth] = candidate.split("-").map(Number);
    let offset = (candYear - year) * 12 + candMonth - month;
    while (cancelledDates.has(candidate)) {
      offset += 1;
      candidate = addMonths(date, offset);
    }
    return candidate;
  }

  const period = repeat * 7;
  while (cancelledDates.has(candidate)) {
    candidate = addDays(candidate, period);
  }
  return candidate;
}

export function weekday(iso: string): number {
  return parseIsoDate(iso).getUTCDay();
}

/** Weeks (Monday first) of the month that contains the given day; null = other month. */
export function monthGrid(iso: string): (string | null)[][] {
  const first = `${iso.slice(0, 7)}-01`;
  const leading = (weekday(first) + 6) % 7;
  const daysInMonth = parseIsoDate(addDays(addMonths(first, 1), -1)).getUTCDate();
  const cells: (string | null)[] = [
    ...Array.from({ length: leading }, () => null),
    ...Array.from({ length: daysInMonth }, (_, index) => addDays(first, index)),
  ];
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, week) => cells.slice(week * 7, week * 7 + 7));
}

export function formatDate(iso: string, locale: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(locale, { ...options, timeZone: "UTC" }).format(parseIsoDate(iso));
}

export function eventDateLabels(iso: string, locale: string) {
  return {
    day: String(parseIsoDate(iso).getUTCDate()),
    month: formatDate(iso, locale, { month: "short" }).replace(".", ""),
    full: formatDate(iso, locale, { year: "numeric", month: "long", day: "numeric" }),
  };
}

/** e.g. "jan. 11–17." */
export function formatDateRange(from: string, to: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { month: "short", day: "numeric", timeZone: "UTC" }).formatRange(
    parseIsoDate(from),
    parseIsoDate(to),
  );
}
