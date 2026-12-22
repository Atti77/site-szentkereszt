"use client";

import { useEffect, useId, useRef, type ReactNode } from "react";
import { Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import type { LocalizedText } from "@/lib/types";

// Text fields have no `name` on purpose: even if the form is submitted before
// the script loads, the browser has nothing to put into the request.

export const fieldClass =
  "w-full min-h-11 rounded-field border border-line-strong bg-surface px-3 py-2.5 text-base text-text placeholder:text-text-muted aria-invalid:border-2 aria-invalid:border-accent-strong";

export function DemoNote({ text = ui.demo.note, locale }: { text?: LocalizedText; locale: string }) {
  return (
    <p className="mb-5 flex gap-2.5 rounded-field bg-accent-soft px-3.5 py-2.5 text-sm text-text">
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-strong" />
      <span>
        <Text text={text} locale={locale} />
      </span>
    </p>
  );
}

export function DemoResult({
  title,
  children,
  note = ui.demo.nothingSent,
  resetLabel,
  onReset,
  locale,
}: {
  title: LocalizedText;
  children?: ReactNode;
  note?: LocalizedText;
  resetLabel: LocalizedText;
  onReset: () => void;
  locale: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div ref={ref} tabIndex={-1} role="status" className="py-6 text-center outline-none">
      <Icon name="check" className="mx-auto mb-3 size-12 text-primary-light" />
      <h3 className="mb-2 text-2xl">
        <Text text={title} locale={locale} />
      </h3>
      {children}
      <p className="mx-auto my-4 max-w-md font-semibold text-text">
        <Text text={note} locale={locale} />
      </p>
      <Button variant="dark" onClick={onReset}>
        <Text text={resetLabel} locale={locale} />
      </Button>
    </div>
  );
}

export type FieldControlProps = {
  id: string;
  "aria-invalid": true | undefined;
  "aria-describedby": string | undefined;
  "aria-required": true | undefined;
};

export function Field({
  label,
  required = false,
  error,
  locale,
  children,
}: {
  label: LocalizedText;
  required?: boolean;
  error?: LocalizedText;
  locale: string;
  children: (props: FieldControlProps) => ReactNode;
}) {
  const id = useId();
  return (
    <div className="mb-4">
      <label id={`${id}-label`} htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        <Text text={label} locale={locale} />
        {required && " *"}
      </label>
      {children({
        id,
        "aria-invalid": error ? true : undefined,
        "aria-describedby": error ? `${id}-error` : undefined,
        "aria-required": required ? true : undefined,
      })}
      <FieldError id={`${id}-error`} error={error} locale={locale} />
    </div>
  );
}

export function FieldError({ id, error, locale }: { id: string; error?: LocalizedText; locale: string }) {
  if (!error) return null;
  return (
    <p id={id} className="mt-1.5 text-sm font-semibold text-accent-strong">
      <Text text={error} locale={locale} />
    </p>
  );
}

export type Choice = {
  value: string;
  label: ReactNode;
  icon?: IconName;
  disabled?: boolean;
};

/** Radio buttons that look like chips or tiles; arrow keys work natively. */
export function ChoiceGroup({
  legend,
  choices,
  value,
  onChange,
  className = "flex flex-wrap gap-2",
  shape = "tile",
}: {
  legend: ReactNode;
  choices: Choice[];
  value: string | null;
  onChange: (value: string) => void;
  className?: string;
  shape?: "tile" | "chip";
}) {
  const name = useId();
  return (
    <fieldset className="mb-5 min-w-0">
      <legend className="mb-2 text-sm font-semibold">{legend}</legend>
      <div className={className}>
        {choices.map((choice) => (
          <label
            key={choice.value}
            className={`relative inline-flex min-h-11 items-center gap-2 border border-line-strong bg-surface px-3.5 py-2 text-sm font-medium transition has-checked:border-primary has-checked:bg-primary has-checked:text-surface has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent-strong has-disabled:cursor-not-allowed has-disabled:border-line has-disabled:line-through has-disabled:opacity-50 ${
              shape === "chip" ? "rounded-full" : "justify-center rounded-field text-center"
            }`}
          >
            <input
              type="radio"
              name={name}
              value={choice.value}
              checked={value === choice.value}
              disabled={choice.disabled}
              onChange={() => onChange(choice.value)}
              className="absolute inset-0 size-full appearance-none opacity-0"
            />
            {choice.icon && <Icon name={choice.icon} className="size-4" />}
            {choice.label}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

/** Moves focus to the first invalid field after a failed submit. */
export function focusFirstInvalid(form: HTMLFormElement) {
  requestAnimationFrame(() => {
    form.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]')?.focus();
  });
}

/** Removes the errors of the fields that have just been changed. */
export function withoutErrorsOf<T extends object>(errors: T, change: object): T {
  return Object.fromEntries(Object.entries(errors).filter(([field]) => !(field in change))) as T;
}
