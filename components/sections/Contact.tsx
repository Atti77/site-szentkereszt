import { Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { EmailLink, PhoneLink } from "@/components/ui/ContactLinks";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { ContactContent, LocalizedText } from "@/lib/types";

export function Contact({ content, locale }: { content: ContactContent; locale: string }) {
  const { address, phone, email } = site.contact;
  return (
    <Section heading={content} locale={locale}>
      <dl className="grid gap-4 md:grid-cols-3">
        <ContactCard icon={<Phone aria-hidden="true" className="size-5" />} label={ui.phone} locale={locale}>
          <PhoneLink phone={phone} locale={locale} />
        </ContactCard>
        <ContactCard icon={<Mail aria-hidden="true" className="size-5" />} label={ui.email} locale={locale}>
          <EmailLink email={email} locale={locale} />
        </ContactCard>
        <ContactCard icon={<MapPin aria-hidden="true" className="size-5" />} label={ui.address} locale={locale}>
          <Text text={address} locale={locale} />
        </ContactCard>
      </dl>
      {content.people.length > 0 && (
        <ul className="mt-4 grid gap-4 md:grid-cols-3">
          {content.people.map((person, index) => (
            <li key={index} className={`${cardClass} p-5`}>
              <h3 className="text-lg">
                <Text text={person.role} locale={locale} />
              </h3>
              <p className="text-sm text-text-muted">
                <Text text={person.name} locale={locale} />
              </p>
              {person.phone && (
                <p className="mt-2 text-sm">
                  <PhoneLink phone={person.phone} locale={locale} />
                </p>
              )}
              {person.email && (
                <p className="mt-1 text-sm wrap-anywhere">
                  <EmailLink email={person.email} locale={locale} />
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}

function ContactCard({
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
    <div className={`${cardClass} p-5`}>
      <dt className="mb-1 flex items-center gap-2 text-sm text-text-muted">
        {icon}
        <Text text={label} locale={locale} />
      </dt>
      <dd className="font-semibold wrap-anywhere">{children}</dd>
    </div>
  );
}
