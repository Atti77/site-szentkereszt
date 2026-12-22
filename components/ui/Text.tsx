import { DEFAULT_LOCALE, resolveText } from "@/lib/i18n";
import type { LocalizedText } from "@/lib/types";

const PLACEHOLDER = /(\[HELYKITÖLTŐ:[^\]]*\])/;

/** Localized text. Highlights [HELYKITÖLTŐ: ...] and marks Hungarian fallbacks for screen readers. */
export function Text({ text, locale }: { text: LocalizedText; locale: string }) {
  const { value, fallback } = resolveText(text, locale);
  const parts = value.split(PLACEHOLDER);
  const content =
    parts.length === 1
      ? value
      : parts.map((part, index) =>
          PLACEHOLDER.test(part) ? (
            <mark key={index} className="rounded bg-placeholder px-1 text-text">
              {part}
            </mark>
          ) : (
            part
          ),
        );
  return fallback ? <span lang={DEFAULT_LOCALE}>{content}</span> : <>{content}</>;
}
