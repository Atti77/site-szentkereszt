import { Clock, MapPin } from "lucide-react";
import type { ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { Picture } from "@/components/ui/Picture";
import { SampleBadge } from "@/components/ui/SampleBadge";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import type { EventCategory, LocalizedText, SiteImage } from "@/lib/types";

export type DateLabels = { day: string; month: string; full: string };
export type CancelledInfo = { reason?: string; nextDateLabel?: string };

export function EventCard({
  title,
  category,
  dateLabels,
  isoDate,
  time,
  place,
  description,
  image,
  sample = false,
  cancelled,
  locale,
  children,
}: {
  title: LocalizedText;
  category: EventCategory;
  dateLabels: DateLabels;
  isoDate?: string;
  time: string;
  place: LocalizedText;
  description?: LocalizedText;
  image?: SiteImage;
  sample?: boolean;
  cancelled?: CancelledInfo;
  locale: string;
  children?: ReactNode;
}) {
  return (
    <article
      className={`flex h-full flex-col overflow-hidden rounded-card border bg-surface shadow-sm ${
        cancelled ? "border-danger/50" : "border-line"
      }`}
    >
      <div
        className={`relative flex h-32 items-end p-3.5 ${cancelled ? "opacity-75 saturate-50" : ""}`}
        style={{
          background: `linear-gradient(135deg, var(--site-event-${category.id}-from), var(--site-event-${category.id}-to))`,
        }}
      >
        {image?.src && <Picture image={image} locale={locale} sizes="(min-width: 1024px) 360px, 100vw" />}
        <time
          dateTime={isoDate}
          className={`relative min-w-13 rounded-field bg-surface px-2.5 py-1.5 text-center leading-tight ${
            cancelled ? "text-text-muted line-through decoration-danger decoration-2" : "text-primary"
          }`}
        >
          <span className="sr-only">{dateLabels.full}</span>
          <span aria-hidden="true" className="block font-heading text-2xl font-bold">
            {dateLabels.day}
          </span>
          <span aria-hidden="true" className="block text-xs font-bold uppercase">
            {dateLabels.month}
          </span>
        </time>
        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-1 text-xs font-semibold text-primary">
          <Icon name={category.icon} className="size-3.5" />
          <Text text={category.label} locale={locale} />
        </span>
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 p-4">
        {(cancelled || sample) && (
          <div className="flex flex-wrap items-center gap-1.5">
            {cancelled && (
              <span className="inline-flex items-center rounded-full bg-danger px-2.5 py-0.5 text-xs font-bold tracking-wide text-surface uppercase">
                <Text text={ui.events.cancelled} locale={locale} />
              </span>
            )}
            {sample && <SampleBadge locale={locale} />}
          </div>
        )}
        <h3 className={`text-xl wrap-anywhere ${cancelled ? "text-text-muted line-through decoration-danger decoration-2" : ""}`}>
          <Text text={title} locale={locale} />
        </h3>
        {cancelled?.reason && (
          <p className="w-full rounded-field border border-danger/25 bg-danger/5 px-3 py-2 text-sm font-medium wrap-anywhere text-danger">
            {cancelled.reason}
          </p>
        )}
        <p className={`flex flex-wrap gap-x-4 gap-y-1 text-sm text-text-muted ${cancelled ? "line-through" : ""}`}>
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="size-4 shrink-0" />
            <Text text={place} locale={locale} />
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden="true" className="size-4 shrink-0" />
            {time}
          </span>
        </p>
        {description && (
          <p className="text-sm wrap-anywhere text-text-muted">
            <Text text={description} locale={locale} />
          </p>
        )}
        {cancelled?.nextDateLabel && (
          <p className="mt-auto pt-2 text-sm font-semibold text-primary">
            <Text text={ui.events.nextHeld} locale={locale} /> {cancelled.nextDateLabel}
          </p>
        )}
        {children && <div className={cancelled?.nextDateLabel ? "pt-1 text-sm" : "mt-auto pt-2 text-sm"}>{children}</div>}
      </div>
    </article>
  );
}
