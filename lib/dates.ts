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
