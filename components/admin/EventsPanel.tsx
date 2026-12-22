"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarX2, ChevronDown, Clock, MapPin, Repeat as RepeatIcon, RotateCcw } from "lucide-react";
import type { Message } from "@/components/admin/MessageBar";
import { fieldClass } from "@/components/forms/fields";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { cardClass, EmptyMessage } from "@/components/ui/Section";
import { admin } from "@/content/admin";
import { ui } from "@/content/ui";
import { formatDate, upcomingOccurrences } from "@/lib/dates";
import { approvedEvents, cancelOccurrence, restoreOccurrence, type DemoState } from "@/lib/demoStore";
import { eventId, findCancellation } from "@/lib/events";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import type { EventCategory, SiteEvent } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const texts = admin.events;
const locale = DEFAULT_LOCALE;
const OCCURRENCE_COUNT = 8;

type ManagedEvent = {
  id: string;
  event: SiteEvent;
  occurrences: string[];
};

export function EventsPanel({
  events,
  state,
  categories,
  onMessage,
}: {
  events: SiteEvent[];
  state: DemoState;
  categories: EventCategory[];
  onMessage: (message: Message | null) => void;
}) {
  const today = useToday();
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [cancellingKey, setCancellingKey] = useState<string | null>(null);
  const [reason, setReason] = useState("");
  const reasonInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (cancellingKey) reasonInput.current?.focus();
  }, [cancellingKey]);

  const managed: ManagedEvent[] = today
    ? [...events, ...approvedEvents(state)]
        .map((event) => {
          const repeat = event.participation?.repeat ?? 0;
          const occurrences = upcomingOccurrences(event.date, repeat, today, repeat > 0 ? OCCURRENCE_COUNT : 1);
          return { id: eventId(event), event, occurrences };
        })
        .filter(({ occurrences }) => occurrences.length > 0)
        .sort((a, b) =>
          `${a.occurrences[0]} ${a.event.time}`.localeCompare(`${b.occurrences[0]} ${b.event.time}`),
        )
    : [];

  function report(saved: boolean, message: Message) {
    onMessage(saved ? message : { text: admin.saveFailed, failed: true });
  }

  function toggleEvent(id: string) {
    setSelectedId((current) => (current === id ? null : id));
    setCancellingKey(null);
    setReason("");
  }

  function startCancel(id: string, date: string) {
    setCancellingKey(`${id}:${date}`);
    setReason("");
  }

  function closeCancelForm(focusId?: string) {
    setCancellingKey(null);
    setReason("");
    if (focusId) requestAnimationFrame(() => document.getElementById(focusId)?.focus());
  }

  function confirmCancel(e: FormEvent<HTMLFormElement>, item: ManagedEvent, date: string) {
    e.preventDefault();
    const title = t(item.event.title, locale);
    const shortDate = formatDate(date, locale, { year: "numeric", month: "short", day: "numeric" });
    const saved = cancelOccurrence(item.id, date, reason);
    report(saved, {
      text: `${texts.cancelledMessage} ${title} (${shortDate})`,
      href: "/#esemenyek",
      undo: () => {
        if (restoreOccurrence(item.id, date)) onMessage(null);
        else report(false, { text: "" });
      },
    });
    if (saved) closeCancelForm();
  }

  function restore(item: ManagedEvent, date: string, previousReason?: string) {
    const title = t(item.event.title, locale);
    const shortDate = formatDate(date, locale, { year: "numeric", month: "short", day: "numeric" });
    report(restoreOccurrence(item.id, date), {
      text: `${texts.restoredMessage} ${title} (${shortDate})`,
      href: "/#esemenyek",
      undo: () => {
        if (cancelOccurrence(item.id, date, previousReason)) onMessage(null);
        else report(false, { text: "" });
      },
    });
  }

  return (
    <>
      <h2 className="text-2xl">{texts.title}</h2>
      <p className="mt-1 mb-4 text-text-muted">{texts.intro}</p>
      {!today ? (
        <p className="py-10 text-center text-text-muted">{admin.loading}</p>
      ) : managed.length === 0 ? (
        <EmptyMessage>{texts.empty}</EmptyMessage>
      ) : (
        <ul className="space-y-3">
          {managed.map((item) => {
            const { id, event, occurrences } = item;
            const isOpen = selectedId === id;
            const repeat = event.participation?.repeat ?? 0;
            const category = categories.find((cat) => cat.id === event.category) ?? categories[0];
            const cancelledCount = occurrences.filter((date) =>
              findCancellation(state.cancellations, id, date),
            ).length;

            return (
              <li key={id} className={`${cardClass} overflow-hidden`}>
                <h3 className="m-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`occurrences-${id}`}
                    onClick={() => toggleEvent(id)}
                    className="flex w-full items-center gap-3.5 p-4 text-left font-body font-normal text-text transition hover:bg-surface-muted/50 sm:p-5"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-field bg-surface-muted text-primary">
                      <Icon name={category.icon} />
                    </span>
                    <span className="block min-w-0 flex-1">
                      <span className="flex flex-wrap items-center gap-2">
                        <span className="font-heading text-lg leading-tight font-bold wrap-anywhere text-primary sm:text-xl">
                          {t(event.title, locale)}
                        </span>
                        {event.sample && <SampleBadge locale={locale} />}
                        {cancelledCount > 0 && (
                          <span className="inline-flex items-center rounded-full bg-danger px-2.5 py-0.5 text-xs font-bold text-surface">
                            {cancelledCount} {texts.cancelledCount}
                          </span>
                        )}
                      </span>
                      <span className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted">
                        <span className="inline-flex items-center gap-1.5">
                          <RepeatIcon aria-hidden="true" className="size-4 shrink-0 text-primary" />
                          {t(ui.submitEvent.repeatOptions[repeat], locale)}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock aria-hidden="true" className="size-4 shrink-0 text-primary" />
                          {event.time}
                        </span>
                        <span className="inline-flex items-center gap-1.5 wrap-anywhere">
                          <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
                          {t(event.place, locale)}
                        </span>
                      </span>
                    </span>
                    <ChevronDown
                      aria-hidden="true"
                      className={`size-5 shrink-0 text-text-muted transition-transform ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                </h3>

                {isOpen && (
                  <div id={`occurrences-${id}`} className="border-t border-line bg-background/60 p-4 sm:p-5">
                    <h4 className="mb-3 text-sm font-bold tracking-wide text-primary uppercase">
                      {repeat > 0 ? texts.occurrencesHeading : texts.singleHeading}
                    </h4>
                    <ol className="space-y-2.5">
                      {occurrences.map((date) => {
                        const cancellation = findCancellation(state.cancellations, id, date);
                        const occKey = `${id}:${date}`;
                        const isCancelling = cancellingKey === occKey;
                        const cancelButtonId = `cancel-occ-${id}-${date}`;
                        const dateText = formatDate(date, locale, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                          weekday: "long",
                        });

                        return (
                          <li
                            key={date}
                            className={`rounded-field border bg-surface p-3.5 ${
                              cancellation ? "border-danger/45 bg-danger/5" : "border-line"
                            }`}
                          >
                            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                              <div className="min-w-0 flex-1">
                                <div className="flex flex-wrap items-center gap-2">
                                  <span
                                    className={`font-medium ${
                                      cancellation ? "text-text-muted line-through decoration-danger decoration-2" : ""
                                    }`}
                                  >
                                    {dateText} · {event.time}
                                  </span>
                                  {cancellation && (
                                    <span className="inline-flex items-center rounded-full bg-danger px-2.5 py-0.5 text-xs font-bold tracking-wide text-surface uppercase">
                                      {texts.cancelledBadge}
                                    </span>
                                  )}
                                </div>
                                {cancellation?.reason && (
                                  <p className="mt-1 text-sm font-medium wrap-anywhere text-danger">
                                    {cancellation.reason}
                                  </p>
                                )}
                              </div>

                              <div className="grid shrink-0 sm:block">
                                {cancellation ? (
                                  <Button
                                    variant="outline"
                                    onClick={() => restore(item, date, cancellation.reason)}
                                  >
                                    <RotateCcw aria-hidden="true" className="size-4" />
                                    {texts.restore}
                                    <span className="sr-only"> – {dateText}</span>
                                  </Button>
                                ) : (
                                  !isCancelling && (
                                    <Button
                                      id={cancelButtonId}
                                      variant="outline"
                                      onClick={() => startCancel(id, date)}
                                    >
                                      <CalendarX2 aria-hidden="true" className="size-4" />
                                      {texts.cancel}
                                      <span className="sr-only"> – {dateText}</span>
                                    </Button>
                                  )
                                )}
                              </div>
                            </div>

                            {isCancelling && (
                              <form
                                onSubmit={(e) => confirmCancel(e, item, date)}
                                onKeyDown={(e) => {
                                  if (e.key === "Escape") closeCancelForm(cancelButtonId);
                                }}
                                className="mt-3 space-y-3 border-t border-line pt-3"
                              >
                                <div>
                                  <label
                                    htmlFor={`reason-${occKey}`}
                                    className="mb-1 block text-sm font-semibold"
                                  >
                                    {texts.reasonLabel}
                                  </label>
                                  <input
                                    ref={reasonInput}
                                    id={`reason-${occKey}`}
                                    type="text"
                                    maxLength={160}
                                    placeholder={texts.reasonPlaceholder}
                                    value={reason}
                                    onChange={(e) => setReason(e.target.value)}
                                    className={fieldClass}
                                  />
                                </div>
                                <div className="grid gap-2 sm:flex sm:flex-wrap">
                                  <Button type="submit" variant="danger">
                                    <CalendarX2 aria-hidden="true" className="size-4" />
                                    {texts.confirmCancel}
                                  </Button>
                                  <Button variant="outline" onClick={() => closeCancelForm(cancelButtonId)}>
                                    {texts.back}
                                  </Button>
                                </div>
                              </form>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}
