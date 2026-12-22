"use client";

import { useState } from "react";
import { Bell } from "lucide-react";
import { EventCard, type DateLabels } from "@/components/ui/EventCard";
import { EventExtras } from "@/components/ui/EventExtras";
import { EmptyMessage } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { eventDateLabels, nextOccurrence } from "@/lib/dates";
import { approvedEvents, useDemoState } from "@/lib/demoStore";
import { t } from "@/lib/i18n";
import type { EventCategory, LinkItem, LocalizedText, SiteEvent } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const ALL = "all";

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

  const accepted = approvedEvents(demo).map((event) => {
    const date = nextOccurrence(event.date, event.participation.repeat, today ?? event.date) ?? event.date;
    return { ...event, date, dateLabels: eventDateLabels(date, locale) };
  });
  const upcoming = [...events, ...accepted]
    .filter((event) => event.sample || !today || event.date >= today)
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
              <li key={event.id ?? `${event.date}-${event.time}-${t(event.title, locale)}`}>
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
                  locale={locale}
                >
                  {event.participation && <EventExtras {...event.participation} locale={locale} />}
                  {notifyLink?.href && (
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
