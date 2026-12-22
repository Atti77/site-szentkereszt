import { Picture } from "@/components/ui/Picture";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { cardClass, EmptyMessage, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import type { NewsContent } from "@/lib/types";

type NewsItem = NewsContent["items"][number];

export function News({ content, locale }: { content: NewsContent; locale: string }) {
  const [main, ...others] = content.items;
  return (
    <Section heading={content} locale={locale}>
      {main ? (
        <div className={`grid items-start gap-5 ${others.length > 0 ? "lg:grid-cols-[1.4fr_1fr]" : ""}`}>
          <article className={`${cardClass} overflow-hidden`}>
            <div className="relative h-56 lg:h-72">
              <Picture image={main.image} locale={locale} sizes="(min-width: 1024px) 640px, 100vw" />
            </div>
            <div className="p-5">
              <NewsText item={main} locale={locale} large />
            </div>
          </article>
          {others.length > 0 && (
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              {others.map((item, index) => (
                <li key={index}>
                  <article className={`${cardClass} h-full px-4 py-3.5`}>
                    <NewsText item={item} locale={locale} />
                  </article>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <EmptyMessage>
          <Text text={content.emptyMessage} locale={locale} />
        </EmptyMessage>
      )}
    </Section>
  );
}

function NewsText({ item, locale, large = false }: { item: NewsItem; locale: string; large?: boolean }) {
  return (
    <>
      <p className="flex flex-wrap items-center gap-2 text-xs font-semibold text-accent-strong">
        {item.sample && <SampleBadge locale={locale} />}
        <span>
          <Text text={item.category} locale={locale} />
        </span>
      </p>
      <h3 className={large ? "mt-2 mb-2 text-2xl" : "mt-1.5 mb-1 text-lg"}>
        <Text text={item.title} locale={locale} />
      </h3>
      <p className="text-sm text-text-muted">
        <Text text={item.summary} locale={locale} />
      </p>
      {item.href && (
        <a
          href={item.href}
          aria-label={`${t(ui.readMore, locale)}: ${t(item.title, locale)}`}
          className="mt-3 inline-block text-sm font-semibold text-accent-strong underline underline-offset-4"
        >
          <Text text={ui.readMore} locale={locale} />
        </a>
      )}
    </>
  );
}
