import { ExternalLink, Info } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Container, SectionTitle } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { getBookingUrl } from "@/lib/site";
import type { BookingContent } from "@/lib/types";

export function Booking({ content, locale }: { content: BookingContent; locale: string }) {
  const bookingUrl = getBookingUrl();
  const { phone } = site.contact;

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
                <ButtonLink href={bookingUrl} external fullWidth>
                  <Icon name="calendar" />
                  <Text text={ui.booking.action} locale={locale} />
                  <ExternalLink aria-hidden="true" className="size-4" />
                  <span className="sr-only">
                    {" "}
                    <Text text={ui.directionsHint} locale={locale} />
                  </span>
                </ButtonLink>
                <p className="mt-4 flex gap-2.5 rounded-field bg-accent-soft px-3.5 py-2.5 text-sm text-text">
                  <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-strong" />
                  <span>
                    <Text text={ui.booking.demoWarning} locale={locale} />
                  </span>
                </p>
              </>
            ) : (
              <div className="rounded-field bg-surface-muted p-4">
                <p className="mb-3 text-sm text-text-muted">
                  <Text text={ui.booking.phoneFallback} locale={locale} />
                </p>
                {phone.number ? (
                  <ButtonLink href={`tel:${phone.number}`} variant="dark" fullWidth>
                    <Icon name="phone" />
                    <Text text={phone.display} locale={locale} />
                  </ButtonLink>
                ) : (
                  <p className="flex items-center gap-2 font-semibold text-primary">
                    <Icon name="phone" />
                    <Text text={phone.display} locale={locale} />
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
