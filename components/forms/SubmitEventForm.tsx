"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Lock, Repeat, Ticket } from "lucide-react";
import { DatePicker } from "@/components/forms/DatePicker";
import {
  ChoiceGroup,
  DemoNote,
  DemoResult,
  Field,
  fieldClass,
  focusFirstInvalid,
  withoutErrorsOf,
} from "@/components/forms/fields";
import { Button } from "@/components/ui/Button";
import { EventCard } from "@/components/ui/EventCard";
import { Icon } from "@/components/ui/Icon";
import { cardClass, Eyebrow } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { eventDateLabels } from "@/lib/dates";
import { t } from "@/lib/i18n";
import type { EventCategory, LocalizedText, SubmitEventContent } from "@/lib/types";
import { useToday } from "@/lib/useToday";

const texts = ui.submitEvent;
const legendClass = "mb-3 font-heading text-lg font-bold text-primary";

/** 07:00, 07:30 ... 22:30 */
const TIMES = Array.from({ length: 32 }, (_, index) => {
  const hour = String(7 + Math.floor(index / 2)).padStart(2, "0");
  return `${hour}:${index % 2 ? "30" : "00"}`;
});

type FormState = {
  title: string;
  description: string;
  date: string | null;
  time: string;
  repeat: number;
  place: number;
  otherPlace: string;
  paid: boolean;
  registration: boolean;
  organizer: string;
  contact: string;
};

const emptyForm: FormState = {
  title: "",
  description: "",
  date: null,
  time: "17:00",
  repeat: 0,
  place: 0,
  otherPlace: "",
  paid: false,
  registration: false,
  organizer: "",
  contact: "",
};

type Errors = Partial<Record<keyof FormState, LocalizedText>>;

export function SubmitEventForm({
  content,
  categories,
  locale,
}: {
  content: SubmitEventContent;
  categories: EventCategory[];
  locale: string;
}) {
  const [form, setForm] = useState(emptyForm);
  const [categoryId, setCategoryId] = useState<string>(categories[0].id);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const today = useToday();

  useEffect(() => {
    if (!imageUrl) return;
    return () => URL.revokeObjectURL(imageUrl);
  }, [imageUrl]);

  const isOtherPlace = form.place === content.places.length;
  const place = isOtherPlace ? form.otherPlace || texts.otherPlace : content.places[form.place];
  const category = categories.find(({ id }) => id === categoryId) ?? categories[0];

  function update(change: Partial<FormState>) {
    setForm((current) => ({ ...current, ...change }));
    setErrors((current) => withoutErrorsOf(current, change));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const requiredTexts = ["title", "description", "organizer", "contact"] as const;
    const found: Errors = {};
    for (const field of requiredTexts) {
      if (!form[field].trim()) found[field] = ui.form.required;
    }
    if (!form.date) found.date = ui.form.requiredDate;
    if (isOtherPlace && !form.otherPlace.trim()) found.otherPlace = ui.form.required;

    setErrors(found);
    if (Object.keys(found).length > 0) focusFirstInvalid(event.currentTarget);
    else setSent(true);
  }

  function reset() {
    setForm(emptyForm);
    setCategoryId(categories[0].id);
    setImageUrl(null);
    setSent(false);
  }

  return (
    <div className="grid items-start gap-7 lg:grid-cols-[1.3fr_1fr]">
      <div className={`${cardClass} min-w-0 p-5 sm:p-6`}>
        {sent ? (
          <DemoResult title={texts.resultTitle} resetLabel={texts.again} onReset={reset} locale={locale} />
        ) : (
          <form noValidate onSubmit={submit}>
            <DemoNote locale={locale} />

            <fieldset className="mb-6 min-w-0">
              <legend className={legendClass}>
                <Text text={texts.stepWhat} locale={locale} />
              </legend>
              <Field label={texts.title} required error={errors.title} locale={locale}>
                {(props) => (
                  <input
                    {...props}
                    type="text"
                    maxLength={60}
                    placeholder={t(texts.titleExample, locale)}
                    value={form.title}
                    onChange={(event) => update({ title: event.target.value })}
                    className={fieldClass}
                  />
                )}
              </Field>
              <ChoiceGroup
                legend={<Text text={texts.category} locale={locale} />}
                shape="chip"
                value={categoryId}
                onChange={setCategoryId}
                choices={categories.map(({ id, label, icon }) => ({
                  value: id,
                  icon,
                  label: <Text text={label} locale={locale} />,
                }))}
              />
              <Field label={texts.description} required error={errors.description} locale={locale}>
                {(props) => (
                  <textarea
                    {...props}
                    rows={4}
                    maxLength={300}
                    placeholder={t(texts.descriptionExample, locale)}
                    value={form.description}
                    onChange={(event) => update({ description: event.target.value })}
                    className={fieldClass}
                  />
                )}
              </Field>
            </fieldset>

            <fieldset className="mb-6 min-w-0">
              <legend className={legendClass}>
                <Text text={texts.stepWhen} locale={locale} />
              </legend>
              <div className="grid gap-x-3 sm:grid-cols-2">
                <Field label={texts.date} required error={errors.date} locale={locale}>
                  {(props) => (
                    <DatePicker
                      // Remounts once the visitor's current day is known.
                      key={today}
                      value={form.date}
                      onChange={(date) => update({ date })}
                      min={today ?? "2026-01-01"}
                      locale={locale}
                      controlProps={props}
                    />
                  )}
                </Field>
                <Field label={texts.time} locale={locale}>
                  {(props) => (
                    <select
                      {...props}
                      value={form.time}
                      onChange={(event) => update({ time: event.target.value })}
                      className={fieldClass}
                    >
                      {TIMES.map((time) => (
                        <option key={time}>{time}</option>
                      ))}
                    </select>
                  )}
                </Field>
              </div>
              <Field label={texts.repeat} locale={locale}>
                {(props) => (
                  <select
                    {...props}
                    value={form.repeat}
                    onChange={(event) => update({ repeat: Number(event.target.value) })}
                    className={fieldClass}
                  >
                    {texts.repeatOptions.map((option, index) => (
                      <option key={index} value={index}>
                        {t(option, locale)}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              <Field label={texts.place} locale={locale}>
                {(props) => (
                  <select
                    {...props}
                    value={form.place}
                    onChange={(event) => update({ place: Number(event.target.value) })}
                    className={fieldClass}
                  >
                    {[...content.places, texts.otherPlace].map((option, index) => (
                      <option key={index} value={index}>
                        {t(option, locale)}
                      </option>
                    ))}
                  </select>
                )}
              </Field>
              {isOtherPlace && (
                <Field label={texts.otherPlaceName} required error={errors.otherPlace} locale={locale}>
                  {(props) => (
                    <input
                      {...props}
                      type="text"
                      maxLength={60}
                      value={form.otherPlace}
                      onChange={(event) => update({ otherPlace: event.target.value })}
                      className={fieldClass}
                    />
                  )}
                </Field>
              )}
            </fieldset>

            <fieldset className="mb-6 min-w-0">
              <legend className={legendClass}>
                <Text text={texts.stepParticipation} locale={locale} />
              </legend>
              <ChoiceGroup
                legend={<Text text={texts.fee} locale={locale} />}
                className="grid grid-cols-2 gap-2"
                value={form.paid ? "paid" : "free"}
                onChange={(value) => update({ paid: value === "paid" })}
                choices={[
                  { value: "free", label: <Text text={texts.free} locale={locale} /> },
                  { value: "paid", label: <Text text={texts.paid} locale={locale} /> },
                ]}
              />
              <ChoiceGroup
                legend={<Text text={texts.registration} locale={locale} />}
                className="grid grid-cols-2 gap-2"
                value={form.registration ? "yes" : "no"}
                onChange={(value) => update({ registration: value === "yes" })}
                choices={[
                  { value: "no", label: <Text text={texts.registrationNo} locale={locale} /> },
                  { value: "yes", label: <Text text={texts.registrationYes} locale={locale} /> },
                ]}
              />
              <Field label={texts.image} locale={locale}>
                {(props) => (
                  <input
                    {...props}
                    type="file"
                    accept="image/*"
                    onChange={(event) => {
                      const file = event.target.files?.[0];
                      setImageUrl(file ? URL.createObjectURL(file) : null);
                    }}
                    className={`${fieldClass} file:mr-3 file:rounded-full file:border-0 file:bg-surface-muted file:px-3 file:py-1 file:text-sm file:font-semibold`}
                  />
                )}
              </Field>
            </fieldset>

            <fieldset className="mb-6 min-w-0">
              <legend className={legendClass}>
                <Text text={texts.stepOrganizer} locale={locale} />
              </legend>
              <p className="mb-4 flex gap-2 rounded-field bg-surface-muted px-3 py-2 text-sm text-primary">
                <Lock aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                <span>
                  <Text text={texts.organizerPrivate} locale={locale} />
                </span>
              </p>
              <div className="grid gap-x-3 sm:grid-cols-2">
                <Field label={texts.organizer} required error={errors.organizer} locale={locale}>
                  {(props) => (
                    <input
                      {...props}
                      type="text"
                      autoComplete="name"
                      value={form.organizer}
                      onChange={(event) => update({ organizer: event.target.value })}
                      className={fieldClass}
                    />
                  )}
                </Field>
                <Field label={texts.contact} required error={errors.contact} locale={locale}>
                  {(props) => (
                    <input
                      {...props}
                      type="text"
                      value={form.contact}
                      onChange={(event) => update({ contact: event.target.value })}
                      className={fieldClass}
                    />
                  )}
                </Field>
              </div>
            </fieldset>

            <Button type="submit" fullWidth>
              <Text text={texts.submit} locale={locale} />
            </Button>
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
          image={imageUrl ? { src: imageUrl, alt: "" } : undefined}
          locale={locale}
        >
          <span className="flex flex-wrap gap-x-4 gap-y-1 text-text-muted">
            <span className="inline-flex items-center gap-1.5">
              <Ticket aria-hidden="true" className="size-4" />
              <Text text={form.paid ? texts.paid : texts.free} locale={locale} />
            </span>
            {form.repeat > 0 && (
              <span className="inline-flex items-center gap-1.5">
                <Repeat aria-hidden="true" className="size-4" />
                <Text text={texts.repeatOptions[form.repeat]} locale={locale} />
              </span>
            )}
            {form.registration && (
              <span className="font-semibold text-primary">
                <Text text={texts.registrationNeeded} locale={locale} />
              </span>
            )}
          </span>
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
