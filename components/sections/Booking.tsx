import { BookingForm } from "@/components/forms/BookingForm";
import { Container, SectionTitle } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { BookingContent } from "@/lib/types";

export function Booking({ content, locale }: { content: BookingContent; locale: string }) {
  return (
    <section id={content.id} aria-labelledby={`${content.id}-title`} className="bg-surface-muted py-12 lg:py-16">
      <Container className="grid items-start gap-8 lg:grid-cols-[1fr_1.25fr]">
        <div className="min-w-0">
          <SectionTitle heading={content} locale={locale} />
          {content.intro && (
            <p className="mt-4 mb-6 text-text-muted">
              <Text text={content.intro} locale={locale} />
            </p>
          )}
          <ol className="space-y-4">
            {content.steps.map((step, index) => (
              <li key={index} className="flex gap-3">
                <span
                  aria-hidden="true"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-sm font-bold text-surface"
                >
                  {index + 1}
                </span>
                <span>
                  <strong className="block">
                    <Text text={step.title} locale={locale} />
                  </strong>
                  <span className="text-sm text-text-muted">
                    <Text text={step.text} locale={locale} />
                  </span>
                </span>
              </li>
            ))}
          </ol>
        </div>
        <div className="min-w-0 rounded-panel border border-line bg-surface p-5 shadow-md sm:p-6">
          <BookingForm content={content} locale={locale} />
        </div>
      </Container>
    </section>
  );
}
