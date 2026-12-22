import { ButtonLink } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { availableLink } from "@/lib/site";
import type { SightsContent } from "@/lib/types";

export function Sights({ content, locale }: { content: SightsContent; locale: string }) {
  const { feature } = content;
  const featureLink = availableLink(feature?.link);
  return (
    <Section heading={content} locale={locale}>
      {feature && (
        <div className="on-dark relative mb-4 flex min-h-80 items-end overflow-hidden rounded-panel bg-primary-light p-6 text-surface sm:p-8">
          <Picture image={feature.image} locale={locale} sizes="(min-width: 1152px) 1112px, 100vw" labelPosition="top" />
          <div className="absolute inset-0 bg-linear-to-t from-primary via-primary/80 to-primary/10" />
          <div className="relative max-w-xl">
            <h3 className="text-3xl text-surface">
              <Text text={feature.title} locale={locale} />
            </h3>
            <p className="mt-2 mb-5">
              <Text text={feature.text} locale={locale} />
            </p>
            {featureLink?.href && (
              <ButtonLink href={featureLink.href}>
                {featureLink.icon && <Icon name={featureLink.icon} />}
                <Text text={featureLink.label} locale={locale} />
              </ButtonLink>
            )}
          </div>
        </div>
      )}
      <ul className="grid gap-4 md:grid-cols-3">
        {content.items.map((item, index) => (
          <li key={index} className={`${cardClass} overflow-hidden`}>
            <div className="relative h-40">
              <Picture image={item.image} locale={locale} sizes="(min-width: 768px) 360px, 100vw" />
            </div>
            <div className="p-4">
              <h3 className="mb-1 text-lg">
                <Text text={item.title} locale={locale} />
              </h3>
              <p className="text-sm text-text-muted">
                <Text text={item.text} locale={locale} />
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {item.badges.map((badge, badgeIndex) => (
                  <li
                    key={badgeIndex}
                    className="rounded-full bg-surface-muted px-2.5 py-1 text-xs font-semibold text-primary"
                  >
                    <Text text={badge} locale={locale} />
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
