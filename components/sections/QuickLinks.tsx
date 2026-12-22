import { ExternalLink } from "lucide-react";
import { BookingDemoWarning } from "@/components/ui/BookingAction";
import { Icon } from "@/components/ui/Icon";
import { cardClass, Container, hoverCardClass } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import { availableLinks, getBookingUrl } from "@/lib/site";
import type { QuickLinksContent } from "@/lib/types";

export function QuickLinks({
  content,
  locale,
  overlap,
}: {
  content: QuickLinksContent;
  locale: string;
  /** Slides over the bottom edge of the hero. */
  overlap: boolean;
}) {
  const bookingUrl = getBookingUrl();
  const { phone } = site.contact;

  return (
    <nav
      id={content.id}
      aria-label={t(content.title, locale)}
      className={`relative z-10 ${overlap ? "-mt-24 lg:-mt-28" : "pt-10"}`}
    >
      <Container>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {availableLinks(content.items).map((item, index) => {
            const highlightClass = item.highlighted ? "border-accent/40! bg-accent-soft!" : "";
            const iconBoxClass = item.highlighted ? "bg-surface" : "bg-surface-muted";

            if (item.booking) {
              if (bookingUrl) {
                return (
                  <li key={`booking-${index}`}>
                    <a
                      href={bookingUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${hoverCardClass} flex h-full flex-col p-4 sm:p-5 ${highlightClass}`}
                    >
                      <span className="mb-3 flex items-start justify-between gap-2">
                        <span className={`grid size-11 place-items-center rounded-field text-primary ${iconBoxClass}`}>
                          <Icon name={item.icon} />
                        </span>
                        <ExternalLink aria-hidden="true" className="size-4 text-primary/70" />
                      </span>
                      <span className="font-semibold text-primary">
                        <Text text={item.label} locale={locale} />
                        <span className="sr-only">
                          {" "}
                          <Text text={ui.newTabHint} locale={locale} />
                        </span>
                      </span>
                      <span className="text-sm text-text-muted">
                        <Text text={item.description} locale={locale} />
                      </span>
                      <BookingDemoWarning locale={locale} tone="inline" />
                    </a>
                  </li>
                );
              }

              const fallbackContent = (
                <>
                  <span className={`mb-3 grid size-11 place-items-center rounded-field text-primary ${iconBoxClass}`}>
                    <Icon name="phone" />
                  </span>
                  <span className="font-semibold text-primary">
                    <Text text={phone.display} locale={locale} />
                  </span>
                  <span className="text-sm text-text-muted">
                    <Text text={ui.booking.phoneShort} locale={locale} />
                  </span>
                </>
              );

              return (
                <li key={`booking-phone-${index}`}>
                  {phone.number ? (
                    <a
                      href={`tel:${phone.number}`}
                      className={`${hoverCardClass} flex h-full flex-col p-4 sm:p-5 ${highlightClass}`}
                    >
                      {fallbackContent}
                    </a>
                  ) : (
                    <div className={`${cardClass} flex h-full flex-col p-4 sm:p-5 ${highlightClass}`}>
                      {fallbackContent}
                    </div>
                  )}
                </li>
              );
            }

            if (!item.href) return null;

            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`${hoverCardClass} flex h-full flex-col p-4 sm:p-5 ${highlightClass}`}
                >
                  <span className={`mb-3 grid size-11 place-items-center rounded-field text-primary ${iconBoxClass}`}>
                    <Icon name={item.icon} />
                  </span>
                  <span className="font-semibold text-primary">
                    <Text text={item.label} locale={locale} />
                  </span>
                  <span className="text-sm text-text-muted">
                    <Text text={item.description} locale={locale} />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
