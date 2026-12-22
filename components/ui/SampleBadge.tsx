import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";

export function SampleBadge({ locale }: { locale: string }) {
  return (
    <span className="inline-block rounded-full bg-surface-muted px-2.5 py-0.5 text-xs font-semibold text-text">
      <Text text={ui.sample} locale={locale} />
    </span>
  );
}
