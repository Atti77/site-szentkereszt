import { Clock, ExternalLink, FolderOpen, Info, Landmark, Mail, MapPin, Navigation, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/Button";
import { EmailLink, PhoneLink } from "@/components/ui/ContactLinks";
import { Icon } from "@/components/ui/Icon";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { availableLink, availableLinks, getBookingUrl } from "@/lib/site";
import type { LocalizedText, OfficeContent } from "@/lib/types";

const iconClass = "size-5 shrink-0 text-accent-strong";

export function Office({ content, locale }: { content: OfficeContent; locale: string }) {
  const { address, phone, email } = site.contact;
  const { destination, hours, matters } = content;
  const action = availableLink(content.action);
  const bookingUrl = getBookingUrl();
  const hasBookingAction = Boolean(action?.booking && bookingUrl);

  return (
    <Section heading={content} locale={locale}>
      <div className="grid gap-4 lg:grid-cols-3">
        <Card icon={<Landmark aria-hidden="true" className="size-5" />} title={content.name} locale={locale}>
          <dl className="space-y-3 text-sm">
            <ContactRow icon={<MapPin aria-hidden="true" className={iconClass} />} label={ui.address} locale={locale}>
              <Text text={address} locale={locale} />
            </ContactRow>
            <ContactRow icon={<Phone aria-hidden="true" className={iconClass} />} label={ui.phone} locale={locale}>
              <PhoneLink phone={phone} locale={locale} />
            </ContactRow>
            <ContactRow icon={<Mail aria-hidden="true" className={iconClass} />} label={ui.email} locale={locale}>
              <EmailLink email={email} locale={locale} />
            </ContactRow>
          </dl>
          <div className="mt-5 flex flex-wrap gap-2.5">
            {action?.booking ? (
              bookingUrl ? (
                <ButtonLink href={bookingUrl} external>
                  {action.icon && <Icon name={action.icon} />}
                  <Text text={action.label} locale={locale} />
                  <ExternalLink aria-hidden="true" className="size-4" />
                  <span className="sr-only">
                    {" "}
                    <Text text={ui.directionsHint} locale={locale} />
                  </span>
                </ButtonLink>
              ) : (
                phone.number && (
                  <ButtonLink href={`tel:${phone.number}`} variant="dark">
                    <Icon name="phone" />
                    <Text text={phone.display} locale={locale} />
                  </ButtonLink>
                )
              )
            ) : (
              action?.href && (
                <ButtonLink href={action.href}>
                  {action.icon && <Icon name={action.icon} />}
                  <Text text={action.label} locale={locale} />
                </ButtonLink>
              )
            )}
            {destination && (
              <ButtonLink
                external
                variant="outline"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(destination.query)}`}
              >
                <Navigation aria-hidden="true" className="size-5" />
                <Text text={destination.label} locale={locale} />
                <span className="sr-only">
                  {" "}
                  <Text text={ui.directionsHint} locale={locale} />
                </span>
              </ButtonLink>
            )}
          </div>
          {hasBookingAction && (
            <p className="mt-3 flex items-start gap-2 rounded-field bg-accent-soft px-3 py-2 text-xs text-text">
              <Info aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-accent-strong" />
              <span>
                <Text text={ui.booking.demoWarning} locale={locale} />
              </span>
            </p>
          )}
        </Card>

        <Card icon={<Clock aria-hidden="true" className="size-5" />} title={hours.title} locale={locale}>
          <dl className="divide-y divide-dashed divide-line text-sm">
            {hours.days.map((item, index) => (
              <div key={index} className="flex justify-between gap-4 py-2.5">
                <dt>
                  <Text text={item.day} locale={locale} />
                </dt>
                <dd className="text-right font-semibold">
                  <Text text={item.hours} locale={locale} />
                </dd>
              </div>
            ))}
          </dl>
        </Card>

        <Card icon={<FolderOpen aria-hidden="true" className="size-5" />} title={matters.title} locale={locale}>
          <ul className="space-y-1 text-sm">
            {availableLinks(matters.items).map((item, index) => (
              <li key={index} className="flex min-h-9 items-center gap-2.5">
                <Icon name={item.icon} className="size-4 text-accent-strong" />
                {item.href ? (
                  <a href={item.href} className="py-1.5 font-semibold text-primary underline underline-offset-4">
                    <Text text={item.label} locale={locale} />
                  </a>
                ) : (
                  <span>
                    <Text text={item.label} locale={locale} />
                  </span>
                )}
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </Section>
  );
}

function Card({
  icon,
  title,
  locale,
  children,
}: {
  icon: ReactNode;
  title: LocalizedText;
  locale: string;
  children: ReactNode;
}) {
  return (
    <div className={`${cardClass} p-5 sm:p-6`}>
      <h3 className="mb-4 flex items-center gap-2.5 text-xl">
        <span className="grid size-10 shrink-0 place-items-center rounded-field bg-surface-muted text-primary">{icon}</span>
        <span>
          <Text text={title} locale={locale} />
        </span>
      </h3>
      {children}
    </div>
  );
}

function ContactRow({
  icon,
  label,
  locale,
  children,
}: {
  icon: ReactNode;
  label: LocalizedText;
  locale: string;
  children: ReactNode;
}) {
  return (
    <div>
      <dt className="flex gap-2.5 text-text-muted">
        {icon}
        <Text text={label} locale={locale} />
      </dt>
      <dd className="pl-7.5 font-semibold wrap-anywhere">{children}</dd>
    </div>
  );
}
