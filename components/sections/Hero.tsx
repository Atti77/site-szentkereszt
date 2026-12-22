import { BookingButton, BookingDemoWarning } from "@/components/ui/BookingAction";
import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { Container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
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
              return (
                <BookingButton
                  key={`booking-${index}`}
                  label={action.label}
                  icon={action.icon}
                  variant={variant}
                  onDark
                  locale={locale}
                />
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
        {hasBookingButton && <BookingDemoWarning locale={locale} tone="dark" />}
      </Container>
    </section>
  );
}
