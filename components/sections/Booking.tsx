import { BookingButton, BookingDemoWarning } from "@/components/ui/BookingAction";
import { Container, SectionTitle } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { getBookingUrl } from "@/lib/site";
import type { BookingContent } from "@/lib/types";

export function Booking({ content, locale }: { content: BookingContent; locale: string }) {
  const bookingUrl = getBookingUrl();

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
          <h3 className="mb-3 text-lg">
            <Text text={ui.booking.servicesTitle} locale={locale} />
          </h3>
          <ul className="grid gap-2.5 sm:grid-cols-2">
            {content.services.map((service) => (
              <li key={service.id} className="rounded-field border border-line bg-background px-4 py-3">
                <span className="block font-semibold text-text">
                  <Text text={service.label} locale={locale} />
                </span>
                {service.note && (
                  <span className="mt-0.5 block text-xs text-text-muted">
                    <Text text={service.note} locale={locale} />
                  </span>
                )}
              </li>
            ))}
          </ul>

          <div className="mt-6 border-t border-line pt-5">
            {bookingUrl ? (
              <>
                <BookingButton label={ui.booking.action} fullWidth locale={locale} />
                <BookingDemoWarning locale={locale} tone="soft" />
              </>
            ) : (
              <div className="rounded-field bg-surface-muted p-4">
                <p className="mb-3 text-sm text-text-muted">
                  <Text text={ui.booking.phoneFallback} locale={locale} />
                </p>
                <BookingButton label={ui.booking.action} fallbackVariant="dark" fullWidth locale={locale} />
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
