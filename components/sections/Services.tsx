import { Icon } from "@/components/ui/Icon";
import { cardClass, hoverCardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { availableLinks } from "@/lib/site";
import type { ServicesContent } from "@/lib/types";

export function Services({ content, locale }: { content: ServicesContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {availableLinks(content.items).map((item, index) => {
          const body = (
            <>
              <span className="mb-3 grid size-11 place-items-center rounded-field bg-surface-muted text-primary">
                <Icon name={item.icon} />
              </span>
              <h3 className="mb-1 text-lg">
                <Text text={item.label} locale={locale} />
              </h3>
              <p className="text-sm text-text-muted">
                <Text text={item.text} locale={locale} />
              </p>
            </>
          );
          return (
            <li key={index}>
              {item.href ? (
                <a href={item.href} className={`${hoverCardClass} block h-full p-5`}>
                  {body}
                </a>
              ) : (
                <div className={`${cardClass} h-full p-5`}>{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
