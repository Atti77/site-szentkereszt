import { isOccurrenceOf } from "@/lib/dates";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import type { Cancellation, SiteEvent } from "@/lib/types";

/** Stable locale-independent identifier used to match cancellations across /, /sk/ and /admin/. */
export function eventId(event: SiteEvent): string {
  return event.id ?? `${event.date}-${event.time}-${t(event.title, DEFAULT_LOCALE)}`;
}

export function findCancellation(
  cancellations: readonly Cancellation[],
  id: string,
  date: string,
): Cancellation | undefined {
  return cancellations.find((item) => item.eventId === id && item.date === date);
}

/** Valid cancellations belonging to the given event (matching its schedule). */
export function eventCancellations(cancellations: readonly Cancellation[], event: SiteEvent): Cancellation[] {
  const id = eventId(event);
  const repeat = event.participation?.repeat ?? 0;
  return cancellations.filter((item) => item.eventId === id && isOccurrenceOf(event.date, repeat, item.date));
}
