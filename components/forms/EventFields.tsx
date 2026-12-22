"use client";

import { useRef, useState } from "react";
import { Lock } from "lucide-react";
import { DatePicker } from "@/components/forms/DatePicker";
import { ChoiceGroup, Field, fieldClass, focusFirstInvalid, withoutErrorsOf } from "@/components/forms/fields";
import { Button } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { nextOccurrence } from "@/lib/dates";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import { scaledImage } from "@/lib/scaledImage";
import type { EventCategory, EventCategoryId, LocalizedText, Repeat, Submission } from "@/lib/types";
import { localToday, useToday } from "@/lib/useToday";

const texts = ui.submitEvent;
const legendClass = "mb-3 font-heading text-lg font-bold text-primary";

/** 07:00, 07:30 ... 22:30 */
const TIMES = Array.from({ length: 32 }, (_, index) => {
  const hour = String(7 + Math.floor(index / 2)).padStart(2, "0");
  return `${hour}:${index % 2 ? "30" : "00"}`;
});

export type EventFormState = {
  title: string;
  category: EventCategoryId;
  description: string;
  date: string | null;
  time: string;
  repeat: Repeat;
  /** Index in the list of places; the length of the list means "other". */
  place: number;
  otherPlace: string;
  paid: boolean;
  registration: boolean;
  image: string | undefined;
  organizer: string;
  contact: string;
};

type ValidEventForm = EventFormState & { date: string };
type Errors = Partial<Record<keyof EventFormState, LocalizedText>>;

export function emptyEventForm(categories: EventCategory[]): EventFormState {
  return {
    title: "",
    category: categories[0].id,
    description: "",
    date: null,
    time: "17:00",
    repeat: 0,
    place: 0,
    otherPlace: "",
    paid: false,
    registration: false,
    image: undefined,
    organizer: "",
    contact: "",
  };
}

export function formFromSubmission(submission: Submission, places: LocalizedText[]): EventFormState {
  const placeName = t(submission.place, DEFAULT_LOCALE);
  const known = places.findIndex((place) => t(place, DEFAULT_LOCALE) === placeName);
  return {
    title: t(submission.title, DEFAULT_LOCALE),
    category: submission.category,
    description: t(submission.description, DEFAULT_LOCALE),
    date: submission.date,
    time: submission.time,
    repeat: submission.repeat,
    place: known === -1 ? places.length : known,
    otherPlace: known === -1 ? placeName : "",
    paid: submission.paid,
    registration: submission.registration,
    image: submission.image,
    organizer: submission.organizer,
    contact: submission.contact,
  };
}

/** Texts typed on the page of another language are marked with that language too. */
function typedText(value: string, locale: string): LocalizedText {
  const text = value.trim();
  return locale === DEFAULT_LOCALE ? text : { hu: text, [locale]: text };
}

/** The content of a valid form. With `original` the untouched texts keep their translations. */
export function submissionFields(
  form: ValidEventForm,
  places: LocalizedText[],
  locale: string,
  original?: Submission,
): Omit<Submission, "id" | "status" | "sample"> {
  const text = (value: string, before?: LocalizedText) =>
    before && t(before, DEFAULT_LOCALE) === value.trim() ? before : typedText(value, locale);
  return {
    title: text(form.title, original?.title),
    category: form.category,
    description: text(form.description, original?.description),
    date: form.date,
    time: form.time,
    repeat: form.repeat,
    place: places[form.place] ?? text(form.otherPlace, original?.place),
    paid: form.paid,
    registration: form.registration,
    image: form.image,
    organizer: form.organizer.trim(),
    contact: form.contact.trim(),
  };
}

export function useEventForm(initial: EventFormState, places: LocalizedText[]) {
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState<Errors>({});
  /** Saving has to wait, otherwise the new picture would be left out. */
  const [imageLoading, setImageLoading] = useState(false);

  function update(change: Partial<EventFormState>) {
    setForm((current) => ({ ...current, ...change }));
    setErrors((current) => withoutErrorsOf(current, change));
  }

  /**
   * The form when everything is filled in; otherwise shows the errors and returns null.
   * With `original` its own past date may stay when the event can still be accepted: a sample or a repeating one.
   */
  function validate(element: HTMLFormElement, original?: Submission): ValidEventForm | null {
    const today = localToday();
    const canKeepDate = (date: string) =>
      date === original?.date && (original.sample || nextOccurrence(date, form.repeat, today) !== null);
    const found: Errors = {};
    for (const field of ["title", "description", "organizer", "contact"] as const) {
      if (!form[field].trim()) found[field] = ui.form.required;
    }
    if (form.place === places.length && !form.otherPlace.trim()) found.otherPlace = ui.form.required;
    const { date } = form;
    if (!date) found.date = ui.form.requiredDate;
    else if (date < today && !canKeepDate(date)) found.date = ui.form.pastDate;

    setErrors(found);
    if (date && Object.keys(found).length === 0) return { ...form, date };
    focusFirstInvalid(element);
    return null;
  }

  function reset() {
    setForm(initial);
    setErrors({});
  }

  function showError(field: keyof EventFormState, error: LocalizedText) {
    setErrors((current) => ({ ...current, [field]: error }));
  }

  return { form, errors, imageLoading, setImageLoading, update, validate, reset, showError };
}

/** The fields of an event, shared by the public form and the office page. */
export function EventFields({
  state: { form, errors, setImageLoading, update, showError },
  places,
  categories,
  locale,
}: {
  state: ReturnType<typeof useEventForm>;
  places: LocalizedText[];
  categories: EventCategory[];
  locale: string;
}) {
  const today = useToday();
  const [imageInputKey, setImageInputKey] = useState(0);
  const latestFile = useRef<File>(undefined);
  const isOtherPlace = form.place === places.length;

  async function chooseImage(file: File | undefined) {
    // Closing the file window without a choice keeps the current picture.
    if (!file) return;
    latestFile.current = file;
    setImageLoading(true);
    const image = await scaledImage(file);
    // Another picture may have been chosen in the meantime.
    if (latestFile.current !== file) return;
    setImageLoading(false);
    if (image) update({ image });
    else showError("image", texts.imageFailed);
  }

  function removeImage() {
    latestFile.current = undefined;
    setImageLoading(false);
    setImageInputKey((key) => key + 1);
    update({ image: undefined });
  }

  return (
    <>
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
          value={form.category}
          onChange={(value) => update({ category: value as EventCategoryId })}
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
              onChange={(event) => update({ repeat: Number(event.target.value) as Repeat })}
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
              {[...places, texts.otherPlace].map((option, index) => (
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
        <Field label={texts.image} error={errors.image} locale={locale}>
          {(props) => (
            <input
              // A new key empties the field after the picture is removed.
              key={imageInputKey}
              {...props}
              type="file"
              accept="image/*"
              onChange={(event) => chooseImage(event.target.files?.[0])}
              className={`${fieldClass} file:mr-3 file:rounded-full file:border-0 file:bg-surface-muted file:px-3 file:py-1 file:text-sm file:font-semibold`}
            />
          )}
        </Field>
        {form.image && (
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative h-20 w-32 overflow-hidden rounded-field">
              <Picture image={{ src: form.image, alt: "" }} locale={locale} sizes="128px" />
            </div>
            <Button variant="outline" onClick={removeImage}>
              <Text text={texts.removeImage} locale={locale} />
            </Button>
          </div>
        )}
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
    </>
  );
}
