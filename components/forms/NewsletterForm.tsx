"use client";

import { useState, type FormEvent } from "react";
import {
  DemoNote,
  DemoResult,
  Field,
  FieldError,
  fieldClass,
  focusFirstInvalid,
  withoutErrorsOf,
} from "@/components/forms/fields";
import { Button } from "@/components/ui/Button";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import type { LocalizedText } from "@/lib/types";

const texts = ui.newsletter;
const emptyForm = { name: "", email: "", consent: false };
type FormState = typeof emptyForm;
type Errors = Partial<Record<keyof FormState, LocalizedText>>;

export function NewsletterForm({ consent, locale }: { consent: LocalizedText; locale: string }) {
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function update(change: Partial<FormState>) {
    setForm((current) => ({ ...current, ...change }));
    setErrors((current) => withoutErrorsOf(current, change));
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found: Errors = {};
    if (!form.name.trim()) found.name = ui.form.required;
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = ui.form.invalidEmail;
    if (!form.consent) found.consent = ui.form.requiredConsent;

    setErrors(found);
    if (Object.keys(found).length > 0) focusFirstInvalid(event.currentTarget);
    else setSent(true);
  }

  function reset() {
    setForm(emptyForm);
    setSent(false);
  }

  if (sent) {
    return <DemoResult title={texts.resultTitle} resetLabel={texts.again} onReset={reset} locale={locale} />;
  }

  return (
    <form noValidate onSubmit={submit}>
      <DemoNote locale={locale} />
      <Field label={texts.name} required error={errors.name} locale={locale}>
        {(props) => (
          <input
            {...props}
            type="text"
            autoComplete="name"
            value={form.name}
            onChange={(event) => update({ name: event.target.value })}
            className={fieldClass}
          />
        )}
      </Field>
      <Field label={texts.email} required error={errors.email} locale={locale}>
        {(props) => (
          <input
            {...props}
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={(event) => update({ email: event.target.value })}
            className={fieldClass}
          />
        )}
      </Field>
      <div className="mb-5">
        <label className="flex items-start gap-3 text-sm">
          <input
            type="checkbox"
            checked={form.consent}
            aria-required="true"
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={errors.consent ? "newsletter-consent-error" : undefined}
            onChange={(event) => update({ consent: event.target.checked })}
            className="size-6 shrink-0 accent-primary"
          />
          <span>
            <Text text={consent} locale={locale} />
          </span>
        </label>
        <FieldError id="newsletter-consent-error" error={errors.consent} locale={locale} />
      </div>
      <Button type="submit" fullWidth>
        <Text text={texts.submit} locale={locale} />
      </Button>
    </form>
  );
}
