"use client";

import { Siren } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { useDemoState } from "@/lib/demoStore";
import { t } from "@/lib/i18n";
import type { UrgentNotice } from "@/lib/types";

/** The urgent notice published on the office page, at the very top of the public page. */
export function UrgentBanner({ locale }: { locale: string }) {
  const urgent = useDemoState()?.urgent;
  if (!urgent) return null;
  return (
    <aside aria-label={t(ui.urgentNotice.label, locale)}>
      <UrgentNoticeBox notice={urgent} locale={locale} />
    </aside>
  );
}

export function UrgentNoticeBox({
  notice,
  locale,
}: {
  /** Without `publishedAt` it is a preview. */
  notice: Omit<UrgentNotice, "publishedAt"> & { publishedAt?: number };
  locale: string;
}) {
  return (
    <div className="bg-danger py-3.5 text-surface">
      <Container className="flex gap-3">
        <Siren aria-hidden="true" className="mt-0.5 size-6 shrink-0" />
        <div className="min-w-0 wrap-anywhere">
          <p className="text-xs font-bold tracking-widest uppercase">
            <Text text={ui.urgentNotice.label} locale={locale} />
          </p>
          <p className="font-heading text-lg font-bold">
            <Text text={notice.title} locale={locale} />
          </p>
          <p className="whitespace-pre-line">
            <Text text={notice.text} locale={locale} />
          </p>
          {notice.publishedAt !== undefined && (
            // The templates say "today" and "tomorrow", so the time of publishing matters.
            <p className="mt-1 text-sm">
              <Text text={ui.urgentNotice.published} locale={locale} />{" "}
              {new Intl.DateTimeFormat(locale, {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              }).format(notice.publishedAt)}
            </p>
          )}
        </div>
      </Container>
    </div>
  );
}
