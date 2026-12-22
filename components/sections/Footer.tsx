import { EmailLink, PhoneLink } from "@/components/ui/ContactLinks";
import { Container } from "@/components/ui/Section";
import { Text } from "@/components/ui/Text";
import { site } from "@/content/site";
import { ui } from "@/content/ui";
import { availableLinks } from "@/lib/site";
import type { FooterContent } from "@/lib/types";

export function Footer({ content, locale }: { content: FooterContent; locale: string }) {
  const columns = content.columns
    .map((column) => ({ ...column, links: availableLinks(column.links) }))
    .filter((column) => column.links.length > 0);
  return (
    <footer id={content.id} className="on-dark mt-8 bg-footer pt-12 pb-7 text-sm text-surface/90">
      <Container>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr]">
          <div className="space-y-2 wrap-anywhere">
            <p className="font-heading text-lg font-bold text-surface">
              <Text text={site.brand.name} locale={locale} />
            </p>
            <p>
              <Text text={content.about} locale={locale} />
            </p>
            <p>
              <Text text={site.contact.address} locale={locale} />
            </p>
            <p>
              <PhoneLink phone={site.contact.phone} locale={locale} />
            </p>
            <p>
              <EmailLink email={site.contact.email} locale={locale} />
            </p>
          </div>
          {columns.map((column, index) => (
            <div key={index}>
              <h2 className="mb-2 text-base text-surface">
                <Text text={column.title} locale={locale} />
              </h2>
              <ul>
                {column.links.map((link, linkIndex) => (
                  <li key={linkIndex} className="py-1">
                    {link.href ? (
                      <a href={link.href} className="inline-block min-h-6 hover:underline">
                        <Text text={link.label} locale={locale} />
                      </a>
                    ) : (
                      <Text text={link.label} locale={locale} />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-3 border-t border-surface/15 pt-4">
          <p>
            <Text text={content.copyright} locale={locale} />
          </p>
          {content.adminLink?.href && (
            <p>
              <a href={content.adminLink.href} className="inline-block min-h-6 underline hover:no-underline">
                <Text text={content.adminLink.label} locale={locale} />
              </a>
            </p>
          )}
          <p>
            <Text text={ui.builtBy} locale={locale} /> <strong className="text-accent-on-dark">NetVibe</strong>
          </p>
        </div>
      </Container>
    </footer>
  );
}
