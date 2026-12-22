import { Icon } from "@/components/ui/Icon";
import { Container, hoverCardClass } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { t } from "@/lib/i18n";
import { availableLinks } from "@/lib/site";
import type { QuickLinksContent } from "@/lib/types";

export function QuickLinks({
  content,
  locale,
  overlap,
}: {
  content: QuickLinksContent;
  locale: string;
  /** Slides over the bottom edge of the hero. */
  overlap: boolean;
}) {
  return (
    <nav
      id={content.id}
      aria-label={t(content.title, locale)}
      className={`relative z-10 ${overlap ? "-mt-24 lg:-mt-28" : "pt-10"}`}
    >
      <Container>
        <ul className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {availableLinks(content.items).map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={`${hoverCardClass} flex h-full flex-col p-4 sm:p-5 ${
                  item.highlighted ? "border-accent/40! bg-accent-soft!" : ""
                }`}
              >
                <span
                  className={`mb-3 grid size-11 place-items-center rounded-field text-primary ${
                    item.highlighted ? "bg-surface" : "bg-surface-muted"
                  }`}
                >
                  <Icon name={item.icon} />
                </span>
                <span className="font-semibold text-primary">
                  <Text text={item.label} locale={locale} />
                </span>
                <span className="text-sm text-text-muted">
                  <Text text={item.description} locale={locale} />
                </span>
              </a>
            </li>
          ))}
        </ul>
      </Container>
    </nav>
  );
}
