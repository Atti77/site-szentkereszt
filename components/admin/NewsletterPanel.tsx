"use client";

import { useState } from "react";
import { Field, fieldClass } from "@/components/forms/fields";
import { cardClass, EmptyMessage, Eyebrow } from "@/components/ui/Section";
import { admin } from "@/content/admin";
import { addDays, formatDate, formatDateRange, nextOccurrence, weekday } from "@/lib/dates";
import { approvedEvents, type DemoState } from "@/lib/demoStore";
import { eventId, findCancellation } from "@/lib/events";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import type { SiteEvent } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const texts = admin.newsletter;
const locale = DEFAULT_LOCALE;
const WEEKS_AHEAD = 8;

/** The coming weeks that have at least one event, starting with the rest of this week. */
function weeksWithEvents(events: SiteEvent[], today: string) {
  const thisMonday = addDays(today, -((weekday(today) + 6) % 7));
  return Array.from({ length: WEEKS_AHEAD }, (_, index) => {
    const start = addDays(thisMonday, index * 7);
    const end = addDays(start, 6);
    const items = events
      .flatMap((event) => {
        const date = nextOccurrence(event.date, event.participation?.repeat ?? 0, start < today ? today : start);
        return date && date <= end ? [{ ...event, id: eventId(event), date }] : [];
      })
      .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`));
    return { start, label: formatDateRange(start, end, locale), items };
  }).filter(({ items }) => items.length > 0);
}

export function NewsletterPanel({ events, state }: { events: SiteEvent[]; state: DemoState }) {
  const today = useToday();
  const [chosenWeek, setChosenWeek] = useState<string | null>(null);
  const [greeting, setGreeting] = useState(texts.defaultGreeting);
  /** `week eventId` of the events that are left out of the letter. */
  const [leftOut, setLeftOut] = useState<string[]>([]);

  const weeks = today ? weeksWithEvents([...events, ...approvedEvents(state)], today) : [];
  const week = weeks.find(({ start }) => start === chosenWeek) ?? weeks[0];
  const items = (week?.items ?? []).map((event) => {
    const cancellation = findCancellation(state.cancellations, event.id, event.date);
    return {
      key: `${week.start} ${event.id}`,
      title: t(event.title, locale),
      day: formatDate(event.date, locale, { month: "short", day: "numeric", weekday: "long" }),
      details: `${t(event.place, locale)} · ${event.time}`,
      cancellation,
    };
  });
  const included = items.filter(({ key }) => !leftOut.includes(key));

  return (
    <>
      <h2 className="text-2xl">{texts.title}</h2>
      <p className="mt-1 mb-4 text-text-muted">{texts.intro}</p>
      {!week ? (
        <EmptyMessage>{texts.noWeeks}</EmptyMessage>
      ) : (
        <div className="grid items-start gap-5 lg:grid-cols-[1.1fr_1fr]">
          <div className={`${cardClass} min-w-0 p-4 sm:p-5`}>
            <Field label={texts.week} locale={locale}>
              {(props) => (
                <select
                  {...props}
                  value={week.start}
                  onChange={(event) => setChosenWeek(event.target.value)}
                  className={fieldClass}
                >
                  {weeks.map(({ start, label }) => (
                    <option key={start} value={start}>
                      {label}
                    </option>
                  ))}
                </select>
              )}
            </Field>
            <Field label={texts.greeting} locale={locale}>
              {(props) => (
                <textarea
                  {...props}
                  rows={3}
                  maxLength={300}
                  value={greeting}
                  onChange={(event) => setGreeting(event.target.value)}
                  className={fieldClass}
                />
              )}
            </Field>
            <fieldset className="min-w-0">
              <legend className="mb-2 text-sm font-semibold">{texts.events}</legend>
              <div className="space-y-2.5">
                {items.map(({ key, title, day, details, cancellation }) => (
                  <label
                    key={key}
                    className={`flex min-h-11 items-center gap-3 rounded-field border px-3.5 py-2.5 hover:border-primary-light ${
                      cancellation ? "border-danger/45 bg-danger/5" : "border-line"
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={!leftOut.includes(key)}
                      onChange={(event) =>
                        setLeftOut((current) =>
                          event.target.checked ? current.filter((item) => item !== key) : [...current, key],
                        )
                      }
                      className="size-6 shrink-0 accent-primary"
                    />
                    <span className="min-w-0 wrap-anywhere">
                      <span className="flex flex-wrap items-center gap-2">
                        <strong
                          className={`font-semibold ${
                            cancellation ? "text-text-muted line-through decoration-danger" : ""
                          }`}
                        >
                          {title}
                        </strong>
                        {cancellation && (
                          <span className="inline-flex items-center rounded-full bg-danger px-2 py-0.5 text-[11px] font-bold tracking-wide text-surface uppercase">
                            {admin.events.cancelledBadge}
                          </span>
                        )}
                      </span>
                      <span className="block text-sm text-text-muted">
                        {day} · {details}
                      </span>
                      {cancellation?.reason && (
                        <span className="mt-0.5 block text-sm font-medium text-danger">{cancellation.reason}</span>
                      )}
                    </span>
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          <div className="min-w-0">
            <Eyebrow>{texts.preview}</Eyebrow>
            <article className={`${cardClass} overflow-hidden`}>
              <h3 className="bg-primary px-5 py-4 text-xl text-surface">
                {texts.mailTitle} · {week.label}
              </h3>
              <div className="space-y-4 px-5 py-4 wrap-anywhere">
                {greeting.trim() && <p className="whitespace-pre-line">{greeting}</p>}
                <h4 className="font-heading text-lg font-bold text-primary">{texts.mailEvents}</h4>
                {included.length === 0 ? (
                  <p className="text-text-muted">{texts.mailEmpty}</p>
                ) : (
                  <ul className="space-y-3">
                    {included.map(({ key, title, day, details, cancellation }) => (
                      <li
                        key={key}
                        className={`border-l-4 pl-3 ${cancellation ? "border-danger" : "border-accent"}`}
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-accent-strong">{day}</span>
                          {cancellation && (
                            <span className="inline-flex items-center rounded-full bg-danger px-2 py-0.5 text-[11px] font-bold tracking-wide text-surface uppercase">
                              {admin.events.cancelledBadge}
                            </span>
                          )}
                        </div>
                        <strong
                          className={`block font-semibold ${
                            cancellation ? "text-text-muted line-through decoration-danger" : ""
                          }`}
                        >
                          {title}
                        </strong>
                        <span className="block text-sm text-text-muted">{details}</span>
                        {cancellation?.reason && (
                          <span className="mt-0.5 block text-sm font-medium text-danger">{cancellation.reason}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <p className="border-t border-line px-5 py-3 text-xs text-text-muted">{texts.mailFooter}</p>
            </article>
          </div>
        </div>
      )}
    </>
  );
}
