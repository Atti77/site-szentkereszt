import { EventsList } from "@/components/sections/EventsList";
import { Section } from "@/components/ui/Section";
import { site } from "@/content/site";
import { eventDateLabels } from "@/lib/dates";
import { availableLink } from "@/lib/site";
import type { EventsContent } from "@/lib/types";

export function Events({ content, locale }: { content: EventsContent; locale: string }) {
  const events = [...content.items]
    .sort((a, b) => `${a.date} ${a.time}`.localeCompare(`${b.date} ${b.time}`))
    .map((event) => ({ ...event, dateLabels: eventDateLabels(event.date, locale) }));
  return (
    <Section heading={content} locale={locale}>
      <EventsList
        events={events}
        categories={site.eventCategories}
        notifyLink={availableLink(content.notifyLink)}
        emptyMessage={content.emptyMessage}
        locale={locale}
      />
    </Section>
  );
}
