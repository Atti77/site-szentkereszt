import { Icon } from "@/components/ui/Icon";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { availableLinks } from "@/lib/site";
import type { PartnersContent } from "@/lib/types";

const itemClass = "flex h-full items-center gap-3 rounded-field bg-accent-soft p-4 font-medium text-text";

export function Partners({ content, locale }: { content: PartnersContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {availableLinks(content.items).map((item, index) => {
          const body = (
            <>
              <Icon name={item.icon} className="size-5 text-accent-strong" />
              <span>
                <Text text={item.label} locale={locale} />
              </span>
            </>
          );
          return (
            <li key={index}>
              {item.href ? (
                <a href={item.href} className={`${itemClass} transition hover:shadow-md`}>
                  {body}
                </a>
              ) : (
                <div className={itemClass}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
