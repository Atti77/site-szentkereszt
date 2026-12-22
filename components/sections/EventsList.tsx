"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { EventCard, type CancelledInfo, type DateLabels } from "@/components/ui/EventCard";
import { EventExtras } from "@/components/ui/EventExtras";
import { EmptyMessage } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { addDays, eventDateLabels, formatDate, nextHeldOccurrence } from "@/lib/dates";
import { approvedEvents, useDemoState } from "@/lib/demoStore";
import { eventCancellations, eventId } from "@/lib/events";
import { t } from "@/lib/i18n";
import type { Cancellation, EventCategory, LinkItem, LocalizedText, SiteEvent } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const ALL = "all";

type DisplayEvent = SiteEvent & {
  key: string;
  dateLabels: DateLabels;
  cancelled?: CancelledInfo;
};

function expandEvent(
  event: SiteEvent & { dateLabels?: DateLabels },
  cancellations: readonly Cancellation[],
  today: string | null,
  locale: string,
): DisplayEvent[] {
  const id = eventId(event);
  const repeat = event.participation?.repeat ?? 0;
  const matched = eventCancellations(cancellations, event);
  const cancelledDates = new Set(matched.map((item) => item.date));
  const activeCancelled = matched.filter((item) => !today || item.date >= today);

  const items: DisplayEvent[] = activeCancelled.map((item) => {
    const nextAfter =
      repeat > 0 ? nextHeldOccurrence(event.date, repeat, addDays(item.date, 1), cancelledDates) : null;
    const nextDateLabel = nextAfter
      ? formatDate(nextAfter, locale, { year: "numeric", month: "long", day: "numeric" })
      : undefined;
    return {
      ...event,
      key: `${id}-${item.date}`,
      date: item.date,
      dateLabels: eventDateLabels(item.date, locale),
      cancelled: { reason: item.reason, nextDateLabel },
    };
  });

  const from = today ?? event.date;
  const heldDate = nextHeldOccurrence(event.date, repeat, from, cancelledDates);
  if (heldDate) {
    items.push({
      ...event,
      key: `${id}-${heldDate}`,
      date: heldDate,
      dateLabels: heldDate === event.date && event.dateLabels ? event.dateLabels : eventDateLabels(heldDate, locale),
    });
  } else if (event.sample && repeat === 0 && !cancelledDates.has(event.date)) {
    // Non-cancelled sample events stay visible after their date so the demo never looks empty.
    items.push({
      ...event,
      key: `${id}-${event.date}`,
      dateLabels: event.dateLabels ?? eventDateLabels(event.date, locale),
    });
  }

  return items;
}

export function EventsList({
  events,
  categories,
  notifyLink,
  emptyMessage,
  locale,
}: {
  events: (SiteEvent & { dateLabels: DateLabels })[];
  categories: EventCategory[];
  notifyLink?: LinkItem;
  emptyMessage: LocalizedText;
  locale: string;
}) {
  const [filter, setFilter] = useState<string>(ALL);
  const today = useToday();
  const demo = useDemoState();
  const cancellations = demo?.cancellations ?? [];

  const upcoming = [...events, ...approvedEvents(demo)]
    .flatMap((event) => expandEvent(event, cancellations, today, locale))
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));

  if (upcoming.length === 0) {
    return (
      <EmptyMessage>
        <Text text={emptyMessage} locale={locale} />
      </EmptyMessage>
    );
  }

  const visible = upcoming.filter((event) => filter === ALL || event.category === filter);
  const filters = [{ id: ALL, label: ui.events.all }, ...categories];

  return (
    <>
      <div role="group" aria-label={t(ui.events.filterLabel, locale)} className="mb-6 flex flex-wrap gap-2">
        {filters.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={filter === id}
            onClick={() => setFilter(id)}
            className="min-h-11 rounded-full border border-line-strong bg-surface px-4 py-1.5 text-sm font-medium text-text transition hover:border-primary aria-pressed:border-primary aria-pressed:bg-primary aria-pressed:text-surface"
          >
            <Text text={label} locale={locale} />
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {visible.length === 0 ? (
          <EmptyMessage>
            <Text text={ui.events.emptyCategory} locale={locale} />
          </EmptyMessage>
        ) : (
          <ul className={`grid gap-4 sm:grid-cols-2 ${upcoming.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
            {visible.map((event) => (
              <li key={event.key}>
                <EventCard
                  title={event.title}
                  category={categories.find(({ id }) => id === event.category) ?? categories[0]}
                  dateLabels={event.dateLabels}
                  isoDate={event.date}
                  time={event.time}
                  place={event.place}
                  description={event.description}
                  image={event.image}
                  sample={event.sample}
                  cancelled={event.cancelled}
                  locale={locale}
                >
                  {!event.cancelled && event.participation && <EventExtras {...event.participation} locale={locale} />}
                  {!event.cancelled && notifyLink?.href && (
                    <a
                      href={notifyLink.href}
                      className="inline-flex min-h-6 items-center gap-1.5 font-semibold text-accent-strong hover:underline"
                    >
                      <Bell aria-hidden="true" className="size-4" />
                      <Text text={notifyLink.label} locale={locale} />
                    </a>
                  )}
                </EventCard>
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
