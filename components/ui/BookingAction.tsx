import { ExternalLink, Info } from "lucide-react";
import { ButtonLink, type ButtonVariant } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { getBookingUrl } from "@/lib/site";
import type { LocalizedText } from "@/lib/types";

export function BookingButton({
  label,
  icon = "calendar",
  variant = "primary",
  fallbackVariant,
  fullWidth = false,
  hidePhoneWhenNoNumber = false,
  onDark = false,
  locale,
}: {
  label: LocalizedText;
  icon?: IconName;
  variant?: ButtonVariant;
  fallbackVariant?: ButtonVariant;
  fullWidth?: boolean;
  /** Skip the static phone pill when the phone number is already printed right next to the button. */
  hidePhoneWhenNoNumber?: boolean;
  onDark?: boolean;
  locale: string;
}) {
  const bookingUrl = getBookingUrl();
  const { phone } = site.contact;

  if (bookingUrl) {
    return (
      <ButtonLink href={bookingUrl} external variant={variant} fullWidth={fullWidth}>
        <Icon name={icon} />
        <Text text={label} locale={locale} />
        <ExternalLink aria-hidden="true" className="size-4" />
        <span className="sr-only">
          {" "}
          <Text text={ui.newTabHint} locale={locale} />
        </span>
      </ButtonLink>
    );
  }

  if (phone.number) {
    return (
      <ButtonLink href={`tel:${phone.number}`} variant={fallbackVariant ?? variant} fullWidth={fullWidth}>
        <Icon name="phone" />
        <Text text={phone.display} locale={locale} />
      </ButtonLink>
    );
  }

  if (hidePhoneWhenNoNumber) return null;

  return (
    <span
      className={
        onDark
          ? "inline-flex min-h-11 items-center gap-2 rounded-full border border-surface/40 bg-surface/10 px-5 py-2.5 text-[15px] font-semibold text-surface"
          : "inline-flex items-center gap-2 font-semibold text-primary"
      }
    >
      <Icon name="phone" />
      <Text text={phone.display} locale={locale} />
    </span>
  );
}

export function BookingDemoWarning({
  locale,
  tone = "soft",
}: {
  locale: string;
  tone?: "soft" | "compact" | "dark" | "inline";
}) {
  if (!site.bookingDemoWarning) return null;

  if (tone === "inline") {
    return (
      <span className="mt-3 flex items-start gap-1.5 border-t border-accent/25 pt-2.5 text-xs leading-snug text-text">
        <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent-strong" />
        <span>
          <Text text={ui.booking.demoWarning} locale={locale} />
        </span>
      </span>
    );
  }

  if (tone === "dark") {
    return (
      <p className="mt-4 flex max-w-xl items-start gap-2 text-sm text-surface/90">
        <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-on-dark" />
        <span>
          <Text text={ui.booking.demoWarning} locale={locale} />
        </span>
      </p>
    );
  }

  if (tone === "compact") {
    return (
      <p className="mt-3 flex items-start gap-2 rounded-field bg-accent-soft px-3 py-2 text-xs text-text">
        <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent-strong" />
        <span>
          <Text text={ui.booking.demoWarning} locale={locale} />
        </span>
      </p>
    );
  }

  return (
    <p className="mt-4 flex gap-2.5 rounded-field bg-accent-soft px-3.5 py-2.5 text-sm text-text">
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-strong" />
      <span>
        <Text text={ui.booking.demoWarning} locale={locale} />
      </span>
    </p>
  );
}
