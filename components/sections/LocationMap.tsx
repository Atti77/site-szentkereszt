import { MapPin, Navigation } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Picture } from "@/components/ui/Picture";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import type { MapContent } from "@/lib/types";

/** Static map image and a route planning link: no third-party script or cookie. */
export function LocationMap({ content, locale }: { content: MapContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <div className={`${cardClass} grid overflow-hidden lg:grid-cols-[1.4fr_1fr]`}>
        <div className="relative min-h-60 lg:min-h-80">
          <Picture image={content.image} locale={locale} sizes="(min-width: 1024px) 640px, 100vw" />
        </div>
        <div className="p-6">
          <p className="flex gap-2.5 font-semibold">
            <MapPin aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-strong" />
            <span>
              <Text text={site.contact.address} locale={locale} />
            </span>
          </p>
          <ul className="my-4 list-disc space-y-1.5 pl-5 text-sm text-text-muted">
            {content.tips.map((tip, index) => (
              <li key={index}>
                <Text text={tip} locale={locale} />
              </li>
            ))}
          </ul>
          {content.destination ? (
            <ButtonLink
              external
              href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(content.destination)}`}
            >
              <Navigation aria-hidden="true" className="size-5" />
              <Text text={ui.directions} locale={locale} />
              <span className="sr-only">
                {" "}
                <Text text={ui.newTabHint} locale={locale} />
              </span>
            </ButtonLink>
          ) : (
            <p className="text-sm">
              <Text text={ui.missingDestination} locale={locale} />
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
