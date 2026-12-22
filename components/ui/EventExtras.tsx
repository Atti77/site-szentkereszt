import { Repeat as RepeatIcon, Ticket } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import type { Participation } from "@/lib/types";

const texts = ui.submitEvent;

/** Fee, repetition and registration of an event. */
export function EventExtras({ paid, repeat, registration, locale }: Participation & { locale: string }) {
  return (
    <span className="flex flex-wrap gap-x-4 gap-y-1 text-text-muted">
      <span className="inline-flex items-center gap-1.5">
        <Ticket aria-hidden="true" className="size-4" />
        <Text text={paid ? texts.paid : texts.free} locale={locale} />
      </span>
      {repeat > 0 && (
        <span className="inline-flex items-center gap-1.5">
          <RepeatIcon aria-hidden="true" className="size-4" />
          <Text text={texts.repeatOptions[repeat]} locale={locale} />
        </span>
      )}
      {registration && (
        <span className="font-semibold text-primary">
          <Text text={texts.registrationNeeded} locale={locale} />
        </span>
      )}
    </span>
  );
}
