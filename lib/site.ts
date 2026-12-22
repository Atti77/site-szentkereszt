import { site } from "@/content/site";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import type { LinkItem, LocalizedText, SectionKey } from "@/lib/types";

export const enabledSections: SectionKey[] = site.sections
  .filter((section) => section.enabled)
  .map((section) => section.key);

export const locales: string[] = site.secondLanguage.enabled
  ? [DEFAULT_LOCALE, site.secondLanguage.code]
  : [DEFAULT_LOCALE];

export function localePath(locale: string): string {
  return locale === DEFAULT_LOCALE ? "/" : `/${locale}/`;
}

const enabledAnchors = new Set(enabledSections.map((key) => `#${site.content[key].id}`));

/** Drops links that point to a section that is switched off. */
export function availableLinks<T extends LinkItem>(links: T[]): T[] {
  return links.filter((link) => !link.href?.startsWith("#") || enabledAnchors.has(link.href));
}

export function availableLink<T extends LinkItem>(link: T | undefined): T | undefined {
  return link && availableLinks([link])[0];
}

export function menuItems(): { href: string; label: LocalizedText }[] {
  return enabledSections.flatMap((key) => {
    const content = site.content[key];
    return "navLabel" in content && content.navLabel
      ? [{ href: `#${content.id}`, label: content.navLabel }]
      : [];
  });
}
