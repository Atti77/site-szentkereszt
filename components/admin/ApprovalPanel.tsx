"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { CalendarDays, Check, Lock, MapPin, Pencil, TriangleAlert, X } from "lucide-react";
import type { Message } from "@/components/admin/MessageBar";
import { EventFields, formFromSubmission, submissionFields, useEventForm } from "@/components/forms/EventFields";
import { Button } from "@/components/ui/Button";
import { EventExtras } from "@/components/ui/EventExtras";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { cardClass, EmptyMessage } from "@/components/ui/Section";
import { admin } from "@/content/admin";
import { formatDate, nextOccurrence } from "@/lib/dates";
import { removeSubmission, saveSubmission } from "@/lib/demoStore";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import type { EventCategory, LocalizedText, Submission } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const texts = admin.approval;
const locale = DEFAULT_LOCALE;

type ItemProps = {
  places: LocalizedText[];
  categories: EventCategory[];
  onMessage: (message: Message | null) => void;
};

export function ApprovalPanel({ pending, ...itemProps }: ItemProps & { pending: Submission[] }) {
  return (
    <>
      <h2 className="text-2xl">{texts.title}</h2>
      <p className="mt-1 mb-4 text-text-muted">{texts.intro}</p>
      {pending.length === 0 ? (
        <EmptyMessage>{texts.empty}</EmptyMessage>
      ) : (
        <ul className="space-y-4">
          {pending.map((submission) => (
            <li key={submission.id}>
              <SubmissionItem submission={submission} {...itemProps} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

function SubmissionItem({ submission, places, categories, onMessage }: ItemProps & { submission: Submission }) {
  const [editing, setEditing] = useState(false);
  const today = useToday();
  const title = t(submission.title, locale);
  const category = categories.find(({ id }) => id === submission.category) ?? categories[0];
  // The calendar hides past events, so accepting one would seem to do nothing.
  const isPast =
    !submission.sample && today !== null && nextOccurrence(submission.date, submission.repeat, today) === null;
  const editButtonId = `edit-${submission.id}`;

  function report(saved: boolean, message: Message) {
    onMessage(saved ? message : { text: admin.saveFailed, failed: true });
  }

  function undo() {
    if (saveSubmission(submission)) onMessage(null);
    else report(false, { text: "" });
  }

  function approve() {
    report(saveSubmission({ ...submission, status: "approved" }), {
      text: `${texts.approved} ${title}`,
      href: "/#esemenyek",
      undo,
    });
  }

  function reject() {
    report(removeSubmission(submission.id), { text: `${texts.rejected} ${title}`, undo });
  }

  function cancelEditing() {
    setEditing(false);
    requestAnimationFrame(() => document.getElementById(editButtonId)?.focus());
  }

  if (editing) {
    return (
      <EditForm
        submission={submission}
        places={places}
        categories={categories}
        onCancel={cancelEditing}
        onSave={(changed) => {
          const saved = saveSubmission(changed);
          report(saved, { text: `${texts.saved} ${t(changed.title, locale)}` });
          if (saved) setEditing(false);
        }}
      />
    );
  }

  return (
    <article className={`${cardClass} p-4 sm:p-5`}>
      <div className="flex gap-3.5">
        <span className="grid size-11 shrink-0 place-items-center rounded-field bg-surface-muted text-primary">
          <Icon name={category.icon} />
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-xl wrap-anywhere">{title}</h3>
          <p className="mt-0.5 flex flex-wrap items-center gap-2 text-sm text-text-muted">
            {t(category.label, locale)}
            {submission.sample && <SampleBadge locale={locale} />}
          </p>
        </div>
      </div>

      <div className="mt-3 grid gap-4 md:grid-cols-[1fr_17rem]">
        <div className="min-w-0 space-y-2">
          <p className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] font-medium">
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays aria-hidden="true" className="size-4 shrink-0 text-primary" />
              {formatDate(submission.date, locale, {
                year: "numeric",
                month: "long",
                day: "numeric",
                weekday: "long",
              })}{" "}
              {submission.time}
            </span>
            <span className="inline-flex items-center gap-1.5 wrap-anywhere">
              <MapPin aria-hidden="true" className="size-4 shrink-0 text-primary" />
              {t(submission.place, locale)}
            </span>
          </p>
          <p className="text-sm">
            <EventExtras
              paid={submission.paid}
              repeat={submission.repeat}
              registration={submission.registration}
              locale={locale}
            />
          </p>
          <p className="wrap-anywhere whitespace-pre-line">{t(submission.description, locale)}</p>
          {submission.image && (
            <div className="relative h-40 max-w-xs overflow-hidden rounded-field">
              <Picture image={{ src: submission.image, alt: "" }} locale={locale} sizes="320px" />
            </div>
          )}
        </div>
        <dl className="self-start rounded-field bg-surface-muted p-3.5 text-sm wrap-anywhere">
          <dt className="font-semibold text-primary">{texts.organizer}</dt>
          <dd>{submission.organizer}</dd>
          <dt className="mt-1.5 font-semibold text-primary">{texts.contact}</dt>
          <dd>{submission.contact}</dd>
          <dd className="mt-2 flex gap-1.5 text-text-muted">
            <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
            {texts.privateNote}
          </dd>
        </dl>
      </div>

      {isPast && (
        <p className="mt-4 flex gap-2 text-sm font-semibold text-accent-strong">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {texts.past}
        </p>
      )}
      <div className="mt-4 grid gap-2.5 sm:flex sm:flex-wrap">
        <Button variant="dark" disabled={isPast} onClick={approve}>
          <Check aria-hidden="true" className="size-5" />
          {texts.approve}
        </Button>
        <Button variant="outline" id={editButtonId} onClick={() => setEditing(true)}>
          <Pencil aria-hidden="true" className="size-4" />
          {texts.edit}
        </Button>
        <Button variant="outline" onClick={reject}>
          <X aria-hidden="true" className="size-5" />
          {texts.reject}
        </Button>
      </div>
    </article>
  );
}

function EditForm({
  submission,
  places,
  categories,
  onSave,
  onCancel,
}: {
  submission: Submission;
  places: LocalizedText[];
  categories: EventCategory[];
  onSave: (changed: Submission) => void;
  onCancel: () => void;
}) {
  const state = useEventForm(formFromSubmission(submission, places), places);
  const form = useRef<HTMLFormElement>(null);
  useEffect(() => form.current?.focus(), []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const valid = state.validate(event.currentTarget, submission);
    if (valid) onSave({ ...submission, ...submissionFields(valid, places, locale, submission) });
  }

  return (
    <form
      ref={form}
      tabIndex={-1}
      noValidate
      onSubmit={submit}
      aria-label={`${texts.edit}: ${t(submission.title, locale)}`}
      className={`${cardClass} border-primary p-4 outline-none sm:p-5`}
    >
      <EventFields state={state} places={places} categories={categories} locale={locale} />
      <div className="grid gap-2.5 sm:flex sm:flex-wrap">
        <Button type="submit" variant="dark" disabled={state.imageLoading}>
          {texts.save}
        </Button>
        <Button variant="outline" onClick={onCancel}>
          {texts.cancel}
        </Button>
      </div>
    </form>
  );
}
