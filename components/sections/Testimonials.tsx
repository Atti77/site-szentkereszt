import { Quote } from "lucide-react";
import { cardClass, Section } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { TestimonialsContent } from "@/lib/types";

export function Testimonials({ content, locale }: { content: TestimonialsContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <ul className="grid gap-4 md:grid-cols-3">
        {content.items.map((item, index) => (
          <li key={index}>
            <figure className={`${cardClass} h-full p-5`}>
              <Quote aria-hidden="true" className="mb-3 size-6 text-accent-strong" />
              <blockquote>
                <Text text={item.quote} locale={locale} />
              </blockquote>
              <figcaption className="mt-3 text-sm font-semibold text-text-muted">
                <Text text={item.author} locale={locale} />
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>
    </Section>
  );
}
