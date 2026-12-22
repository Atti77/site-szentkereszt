import { TriangleAlert } from "lucide-react";
import { Container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import type { NoticeContent } from "@/lib/types";

export function Notice({ content, locale }: { content: NoticeContent; locale: string }) {
  return (
    <div id={content.id} className="pt-8">
      <Container>
        <p className="flex gap-3 rounded-field border border-l-4 border-line border-l-accent bg-surface px-4 py-3.5 shadow-sm">
          <TriangleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-accent-strong" />
          <span>
            <strong>
              <Text text={content.label} locale={locale} />
            </strong>{" "}
            <Text text={content.text} locale={locale} />
          </span>
        </p>
      </Container>
    </div>
  );
}
