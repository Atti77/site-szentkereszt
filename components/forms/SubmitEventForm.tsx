"use client";

import { useState, type FormEvent } from "react";
import { emptyEventForm, EventFields, submissionFields, useEventForm } from "@/components/forms/EventFields";
import { DemoNote, DemoResult, FieldError } from "@/components/forms/fields";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/ui/EventCard";
import { EventExtras } from "@/components/ui/EventExtras";
import { Icon } from "@/components/ui/Icon";
import { cardClass, Eyebrow } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { eventDateLabels } from "@/lib/dates";
import { newSubmissionId, saveSubmission } from "@/lib/demoStore";
import { t } from "@/lib/i18n";
import type { EventCategory, SubmitEventContent } from "@/lib/types";

const texts = ui.submitEvent;

export function SubmitEventForm({
  content,
  categories,
  adminHref,
  locale,
}: {
  content: SubmitEventContent;
  categories: EventCategory[];
  adminHref?: string;
  locale: string;
}) {
  const state = useEventForm(emptyEventForm(categories), content.places);
  const [sent, setSent] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const { form } = state;
  const place = content.places[form.place] ?? (form.otherPlace || texts.otherPlace);
  const category = categories.find(({ id }) => id === form.category) ?? categories[0];

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaveFailed(false);
    const valid = state.validate(event.currentTarget);
    if (!valid) return;
    const saved = saveSubmission({
      ...submissionFields(valid, content.places, locale),
      id: newSubmissionId(),
      status: "pending",
    });
    if (saved) setSent(true);
    else setSaveFailed(true);
  }

  function reset() {
    state.reset();
    setSent(false);
  }

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[1.3fr_1fr]">
      <div className={`${cardClass} min-w-0 p-5 sm:p-6`}>
        {sent ? (
          <DemoResult
            title={texts.resultTitle}
            note={texts.resultNote}
            resetLabel={texts.again}
            onReset={reset}
            locale={locale}
          >
            <p className="text-lg">
              <Text text={texts.resultText} locale={locale} />
            </p>
            {adminHref && (
              <a
                href={adminHref}
                className="mt-2 inline-flex min-h-11 items-center font-semibold text-accent-strong underline hover:no-underline"
              >
                <Text text={texts.openAdmin} locale={locale} />
              </a>
            )}
          </DemoResult>
        ) : (
          <form noValidate onSubmit={submit}>
            <DemoNote text={texts.demoNote} locale={locale} />
            <EventFields state={state} places={content.places} categories={categories} locale={locale} />
            <Button type="submit" fullWidth disabled={state.imageLoading}>
              <Text text={texts.submit} locale={locale} />
            </Button>
            <div role="alert">
              <FieldError id="submit-event-error" error={saveFailed ? texts.saveFailed : undefined} locale={locale} />
            </div>
          </form>
        )}
      </div>

      <div className="min-w-0 lg:sticky lg:top-24">
        <Eyebrow>
          <Text text={texts.preview} locale={locale} />
        </Eyebrow>
        <p className="mb-3 text-sm text-text-muted">
          <Text text={texts.previewIntro} locale={locale} />
        </p>
        <EventCard
          title={form.title || texts.previewTitle}
          description={form.description || texts.previewDescription}
          category={category}
          dateLabels={
            form.date
              ? eventDateLabels(form.date, locale)
              : { day: "–", month: "–", full: t(ui.datePicker.choose, locale) }
          }
          isoDate={form.date ?? undefined}
          time={form.time}
          place={place}
          image={form.image ? { src: form.image, alt: "" } : undefined}
          locale={locale}
        >
          <EventExtras paid={form.paid} repeat={form.repeat} registration={form.registration} locale={locale} />
        </EventCard>
        <ol className="mt-6 space-y-3 text-sm text-text-muted">
          {content.steps.map((step, index) => (
            <li key={index} className="flex gap-2.5">
              <Icon name={step.icon} className="mt-0.5 size-4 text-primary" />
              <span>
                <strong className="text-primary">
                  <Text text={step.title} locale={locale} />
                </strong>{" "}
                <Text text={step.text} locale={locale} />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
