import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { DEFAULT_LOCALE, t } from "@/lib/i18n";
import { localePath, locales } from "@/lib/site";
import { favicon, fontClassName, themeStyle } from "@/lib/themeStyle";
import "../globals.css";

// "/" is Hungarian, "/<code>/" is the second language (only when it is switched on).
type Params = { params: Promise<{ locale?: string[] }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale: locale === DEFAULT_LOCALE ? [] : [locale] }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const locale = (await params).locale?.[0] ?? DEFAULT_LOCALE;
  const title = t(site.seo.title, locale);
  const description = t(site.seo.description, locale);
  return {
    title,
    description,
    openGraph: { title, description, locale, type: "website" },
    icons: { icon: favicon },
    ...(!site.approvedByClient && { robots: { index: false, follow: false } }),
    ...(site.url && {
      metadataBase: new URL(site.url),
      alternates: {
        canonical: localePath(locale),
        languages: Object.fromEntries(locales.map((code) => [code, localePath(code)])),
      },
    }),
  };
}

export default async function RootLayout({ children, params }: Params & { children: ReactNode }) {
  const locale = (await params).locale?.[0] ?? DEFAULT_LOCALE;
  return (
    <html lang={locale} className={fontClassName} style={themeStyle} data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
