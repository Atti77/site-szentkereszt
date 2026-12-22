import type { Metadata } from "next";
import type { ReactNode } from "react";
import { admin } from "@/content/admin";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { favicon, fontClassName, themeStyle } from "@/lib/themeStyle";
import "../globals.css";

export const metadata: Metadata = {
  title: admin.seoTitle,
  icons: { icon: favicon },
  // Never for search engines, not even after the client approved the site.
  robots: { index: false, follow: false },
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <html lang={DEFAULT_LOCALE} className={fontClassName} style={themeStyle}>
      <body>{children}</body>
    </html>
  );
}
