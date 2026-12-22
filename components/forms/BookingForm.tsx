"use client";

import { useState, type FormEvent } from "react";
import { ChoiceGroup, DemoNote, DemoResult, FieldError } from "@/components/forms/fields";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { addDays, formatDate, weekday } from "@/lib/dates";
import type { BookingContent } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const texts = ui.booking;

/** Pretends that some slots are taken; always the same ones for a given day. */
function isSampleTaken(day: string, slotIndex: number): boolean {
  return (Number(day.slice(8)) + slotIndex * 7) % 4 === 0;
}

export function BookingForm({ content, locale }: { content: BookingContent; locale: string }) {
  const today = useToday();
  const [serviceId, setServiceId] = useState(content.services[0].id);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [showError, setShowError] = useState(false);
  const [sent, setSent] = useState(false);

  const service = content.services.find(({ id }) => id === serviceId) ?? content.services[0];
  const slots = day ? (content.slotsByWeekday[weekday(day)] ?? []) : [];
  const days = today ? Array.from({ length: content.daysShown }, (_, index) => addDays(today, index + 1)) : [];

  function isClosed(iso: string): boolean {
    return !content.slotsByWeekday[weekday(iso)]?.length || Boolean(content.closedDates?.includes(iso));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (day && slot) setSent(true);
    else setShowError(true);
  }

  function reset() {
    setDay(null);
    setSlot(null);
    setShowError(false);
    setSent(false);
  }

  const summary = (
    <p className="text-text-muted">
      <strong className="text-text">
        <Text text={service.label} locale={locale} />
      </strong>
      {day &&
        ` · ${formatDate(day, locale, { year: "numeric", month: "long", day: "numeric", weekday: "long" })}`}
      {slot && ` · ${slot}`}
    </p>
  );

  if (sent) {
    return (
      <DemoResult title={texts.resultTitle} resetLabel={texts.again} onReset={reset} locale={locale}>
        {summary}
      </DemoResult>
    );
  }

  return (
    <form noValidate onSubmit={submit}>
      <div aria-hidden="true" className="mb-5 flex gap-1.5">
        {[true, day !== null, slot !== null].map((done, index) => (
          <span key={index} className={`h-1 flex-1 rounded-full ${done ? "bg-accent" : "bg-line"}`} />
        ))}
      </div>
      <DemoNote locale={locale} />
      <ChoiceGroup
        legend={<Text text={texts.service} locale={locale} />}
        className="grid gap-2 sm:grid-cols-2"
        value={serviceId}
        onChange={setServiceId}
        choices={content.services.map(({ id, label, note }) => ({
          value: id,
          label: (
            <span>
              <Text text={label} locale={locale} />
              {note && (
                <span className="block text-xs font-normal">
                  <Text text={note} locale={locale} />
                </span>
              )}
            </span>
          ),
        }))}
      />
      <div className="min-h-32">
        {today && (
          <ChoiceGroup
            legend={<Text text={texts.day} locale={locale} />}
            className="grid grid-cols-4 gap-2 sm:grid-cols-7"
            value={day}
            onChange={(value) => {
              setDay(value);
              setSlot(null);
              setShowError(false);
            }}
            choices={days.map((iso) => ({
              value: iso,
              disabled: isClosed(iso),
              label: (
                <span className="leading-tight">
                  <span className="sr-only">
                    {formatDate(iso, locale, { month: "long", day: "numeric", weekday: "long" })}
                  </span>
                  <span aria-hidden="true" className="block text-xs">
                    {formatDate(iso, locale, { weekday: "short" })}
                  </span>
                  <span aria-hidden="true" className="block font-heading text-lg font-bold">
                    {Number(iso.slice(8))}
                  </span>
                </span>
              ),
            }))}
          />
        )}
      </div>
      {day && (
        <ChoiceGroup
          legend={<Text text={texts.slot} locale={locale} />}
          className="grid grid-cols-3 gap-2 sm:grid-cols-4"
          value={slot}
          onChange={setSlot}
          choices={slots.map((time, index) => ({
            value: time,
            label: time,
            disabled: isSampleTaken(day, index),
          }))}
        />
      )}
      <div aria-live="polite" className="mb-4 rounded-field bg-background px-3.5 py-3 text-sm">
        {summary}
        {showError && !slot && (
          <FieldError id="booking-error" error={day ? texts.missingSlot : texts.missingDay} locale={locale} />
        )}
      </div>
      <Button type="submit" fullWidth>
        <Text text={texts.submit} locale={locale} />
      </Button>
    </form>
  );
}
