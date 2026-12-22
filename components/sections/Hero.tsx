import { ExternalLink, Info } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { Container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { DEFAULT_LOCALE, resolveText } from "@/lib/i18n";
import { availableLinks, getBookingUrl } from "@/lib/site";
import type { HeroContent } from "@/lib/types";

export function Hero({
  content,
  locale,
  overlapped,
}: {
  content: HeroContent;
  locale: string;
  /** Leaves room for the quick links that slide over the bottom edge. */
  overlapped: boolean;
}) {
  const greeting = content.greeting && resolveText(content.greeting, locale);
  const bookingUrl = getBookingUrl();
  const { phone } = site.contact;
  const actions = availableLinks(content.actions);
  const hasBookingButton = Boolean(bookingUrl) && actions.some((action) => action.booking);

  return (
    <section
      id={content.id}
      aria-labelledby={`${content.id}-title`}
      className="on-dark relative overflow-hidden bg-linear-to-br from-primary to-primary-light text-surface"
    >
      {content.image?.src && (
        <>
          <Picture image={content.image} locale={locale} sizes="100vw" priority labelPosition="top" />
          <div className="absolute inset-0 bg-linear-to-r from-primary via-primary/85 to-primary/60" />
        </>
      )}
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="absolute inset-x-0 -bottom-px h-28 w-full lg:h-40"
      >
        <path
          d="M0 110C200 40 360 60 520 95s340-75 520-25 260 40 400-10v100H0z"
          className="fill-surface-muted"
          opacity=".22"
        />
        <path d="M0 130c240-40 420-10 640-15s360-35 560 5 180 5 240-10v50H0z" className="fill-background" />
      </svg>
      <Container className={`relative pt-14 lg:pt-20 ${overlapped ? "pb-36 lg:pb-44" : "pb-28 lg:pb-40"}`}>
        {greeting && !greeting.fallback && (
          <p
            lang={locale === DEFAULT_LOCALE ? site.secondLanguage.code : DEFAULT_LOCALE}
            className="mb-2.5 font-heading text-lg text-surface/85 italic"
          >
            {greeting.value}
          </p>
        )}
        <h1 id={`${content.id}-title`} className="max-w-3xl text-4xl text-surface sm:text-5xl lg:text-6xl">
          <Text text={content.title} locale={locale} />
        </h1>
        <p className="mt-4 mb-7 max-w-xl text-lg text-surface/95">
          <Text text={content.lead} locale={locale} />
        </p>
        <div className="flex flex-wrap gap-3">
          {actions.map((action, index) => {
            const variant = index === 0 ? "primary" : "ghost";
            if (action.booking) {
              if (bookingUrl) {
                return (
                  <ButtonLink key={`booking-${index}`} href={bookingUrl} external variant={variant}>
                    {action.icon && <Icon name={action.icon} />}
                    <Text text={action.label} locale={locale} />
                    <ExternalLink aria-hidden="true" className="size-4" />
                    <span className="sr-only">
                      {" "}
                      <Text text={ui.directionsHint} locale={locale} />
                    </span>
                  </ButtonLink>
                );
              }
              return phone.number ? (
                <ButtonLink key={`booking-phone-${index}`} href={`tel:${phone.number}`} variant={variant}>
                  <Icon name="phone" />
                  <Text text={phone.display} locale={locale} />
                </ButtonLink>
              ) : (
                <span
                  key={`booking-phone-${index}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-surface/40 bg-surface/10 px-5 py-2.5 text-[15px] font-semibold text-surface"
                >
                  <Icon name="phone" />
                  <Text text={phone.display} locale={locale} />
                </span>
              );
            }
            return (
              action.href && (
                <ButtonLink key={action.href} href={action.href} variant={variant}>
                  {action.icon && <Icon name={action.icon} />}
                  <Text text={action.label} locale={locale} />
                </ButtonLink>
              )
            );
          })}
        </div>
        {hasBookingButton && (
          <p className="mt-4 flex max-w-xl items-start gap-2 text-sm text-surface/90">
            <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-on-dark" />
            <span>
              <Text text={ui.booking.demoWarning} locale={locale} />
            </span>
          </p>
        )}
      </Container>
    </section>
  );
}
