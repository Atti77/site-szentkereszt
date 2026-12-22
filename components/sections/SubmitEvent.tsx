import { SubmitEventForm } from "@/components/forms/SubmitEventForm";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import type { SubmitEventContent } from "@/lib/types";

export function SubmitEvent({ content, locale }: { content: SubmitEventContent; locale: string }) {
  return (
    <Section heading={content} locale={locale}>
      <SubmitEventForm content={content} categories={site.eventCategories} locale={locale} />
    </Section>
  );
}
