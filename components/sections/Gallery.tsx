import { Picture } from "@/components/ui/Picture";
import { Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { GalleryContent } from "@/lib/types";

export function Gallery({ content, locale }: { content: GalleryContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <ul className="grid grid-cols-2 gap-3 lg:grid-cols-3">
        {content.items.map((item, index) => (
          <li key={index}>
            <figure>
              <div className="relative aspect-4/3 overflow-hidden rounded-card border border-line">
                <Picture image={item} locale={locale} sizes="(min-width: 1024px) 360px, 50vw" />
              </div>
              {item.caption && (
                <figcaption className="mt-2 text-sm text-text-muted">
                  <Text text={item.caption} locale={locale} />
                </figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
