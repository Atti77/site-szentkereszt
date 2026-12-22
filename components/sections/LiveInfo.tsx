import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { LiveInfoContent } from "@/lib/types";

/** Keep it switched off until there is a real data source behind it. */
export function LiveInfo({ content, locale }: { content: LiveInfoContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {content.items.map((item, index) => (
          <div key={index} className={`${cardClass} p-4`}>
            <dt className="text-xs text-text-muted">
              <Text text={item.label} locale={locale} />
            </dt>
            <dd className="font-semibold text-primary">
              <Text text={item.value} locale={locale} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
