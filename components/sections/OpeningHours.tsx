import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { OpeningHoursContent } from "@/lib/types";

export function OpeningHours({ content, locale }: { content: OpeningHoursContent; locale: string }) {
  return (
    <Section heading={content} locale={locale} tone="muted">
      <dl className={`${cardClass} max-w-2xl divide-y divide-dashed divide-line px-5 py-2`}>
        {content.days.map((item, index) => (
          <div key={index} className="flex flex-wrap justify-between gap-x-6 py-2.5">
            <dt>
              <Text text={item.day} locale={locale} />
            </dt>
            <dd className="font-semibold">
              <Text text={item.hours} locale={locale} />
            </dd>
          </div>
        ))}
      </dl>
      {content.note && (
        <p className="mt-4 text-sm text-text-muted">
          <Text text={content.note} locale={locale} />
        </p>
      )}
    </Section>
  );
}
