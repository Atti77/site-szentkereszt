import { Check } from "lucide-react";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { NewsletterContent } from "@/lib/types";

export function Newsletter({ content, locale }: { content: NewsletterContent; locale: string }) {
  return (
    <section id={content.id} aria-labelledby={`${content.id}-title`} className="py-12 lg:py-16">
      <Container>
        <div className="grid gap-8 rounded-panel bg-primary px-5 py-8 text-surface sm:p-10 lg:grid-cols-[1fr_1.1fr]">
          <div className="min-w-0">
            {content.eyebrow && (
              <p className="mb-1.5 text-xs font-bold tracking-widest text-accent-on-dark uppercase">
                <Text text={content.eyebrow} locale={locale} />
              </p>
            )}
            <h2 id={`${content.id}-title`} className="text-3xl text-surface lg:text-4xl">
              <Text text={content.title} locale={locale} />
            </h2>
            {content.intro && (
              <p className="mt-3">
                <Text text={content.intro} locale={locale} />
              </p>
            )}
            <ul className="mt-5 space-y-2">
              {content.benefits.map((benefit, index) => (
                <li key={index} className="flex gap-2.5">
                  <Check aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-on-dark" />
                  <span>
                    <Text text={benefit} locale={locale} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <div className="min-w-0 rounded-card bg-surface p-5 text-text sm:p-6">
            <NewsletterForm consent={content.consent} locale={locale} />
          </div>
        </div>
      </Container>
    </section>
  );
}
