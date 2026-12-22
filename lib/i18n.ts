import type { LocalizedText } from "@/lib/types";

export const DEFAULT_LOCALE = "hu";

/** Text for the locale; `fallback` is true when the Hungarian original had to be used. */
export function resolveText(text: LocalizedText, locale: string): { value: string; fallback: boolean } {
  if (typeof text === "string") return { value: text, fallback: locale !== DEFAULT_LOCALE };
  const translated = text[locale];
  if (translated) return { value: translated, fallback: false };
  return { value: text.hu, fallback: locale !== DEFAULT_LOCALE };
}

export function t(text: LocalizedText, locale: string): string {
  return resolveText(text, locale).value;
}
