import type { ReactNode } from "react";
import { Text } from "@/components/ui/Text";
import type { SectionHeading } from "@/lib/types";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 ${className}`}>{children}</div>;
}

export function Section({
  heading,
  locale,
  tone = "plain",
  children,
}: {
  heading: SectionHeading;
  locale: string;
  tone?: "plain" | "muted";
  children: ReactNode;
}) {
  return (
    <section
      id={heading.id}
      aria-labelledby={`${heading.id}-title`}
      className={`py-12 lg:py-16 ${tone === "muted" ? "bg-surface-muted" : ""}`}
    >
      <Container>
        <div className="mb-7 flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
          <SectionTitle heading={heading} locale={locale} />
          {heading.intro && (
            <p className="max-w-xl text-text-muted">
              <Text text={heading.intro} locale={locale} />
            </p>
          )}
        </div>
        {children}
      </Container>
    </section>
  );
}

export function SectionTitle({ heading, locale }: { heading: SectionHeading; locale: string }) {
  return (
    <div>
      {heading.eyebrow && (
        <Eyebrow>
          <Text text={heading.eyebrow} locale={locale} />
        </Eyebrow>
      )}
      <h2 id={`${heading.id}-title`} className="text-3xl lg:text-4xl">
        <Text text={heading.title} locale={locale} />
      </h2>
    </div>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="mb-1.5 text-xs font-bold tracking-widest text-accent-strong uppercase">{children}</p>;
}

export function EmptyMessage({ children }: { children: ReactNode }) {
  return (
    <p className="rounded-card border border-dashed border-line-strong bg-surface p-8 text-center text-text-muted">
      {children}
    </p>
  );
}

export const cardClass = "rounded-card border border-line bg-surface shadow-sm";
export const hoverCardClass = `${cardClass} transition hover:-translate-y-0.5 hover:border-primary-light hover:shadow-md`;
