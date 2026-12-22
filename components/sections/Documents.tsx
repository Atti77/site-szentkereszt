import { Download, FileText } from "lucide-react";
import { cardClass, EmptyMessage, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import type { DocumentsContent } from "@/lib/types";

export function Documents({ content, locale }: { content: DocumentsContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      {content.items.length === 0 ? (
        <EmptyMessage>
          <Text text={content.emptyMessage} locale={locale} />
        </EmptyMessage>
      ) : (
        <ul className={`${cardClass} divide-y divide-line`}>
          {content.items.map((item, index) => (
            <li key={index} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-5 py-4">
              <FileText aria-hidden="true" className="size-6 shrink-0 text-primary" />
              <div className="min-w-40 flex-1">
                <h3 className="font-body text-base font-semibold">
                  <Text text={item.title} locale={locale} />
                </h3>
                {item.meta && (
                  <p className="text-sm text-text-muted">
                    <Text text={item.meta} locale={locale} />
                  </p>
                )}
              </div>
              {item.file ? (
                <a
                  href={item.file}
                  download
                  aria-label={`${t(ui.download, locale)}: ${t(item.title, locale)}`}
                  className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line-strong px-4 text-sm font-semibold text-primary transition hover:border-primary hover:bg-surface-muted"
                >
                  <Download aria-hidden="true" className="size-4" />
                  <Text text={ui.download} locale={locale} />
                </a>
              ) : (
                <span className="text-sm">
                  <Text text={ui.missingFile} locale={locale} />
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
}
