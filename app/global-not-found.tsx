import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/Button";
import { ui } from "@/content/ui";
import { DEFAULT_LOCALE } from "@/lib/i18n";
import { favicon, fontClassName, themeStyle } from "@/lib/themeStyle";
import "./globals.css";

export const metadata: Metadata = { title: ui.notFound.title, icons: { icon: favicon } };

export default function GlobalNotFound() {
  return (
    <html lang={DEFAULT_LOCALE} className={fontClassName} style={themeStyle}>
      <body>
        <main className="mx-auto flex min-h-dvh max-w-xl flex-col items-center justify-center gap-4 px-5 text-center">
          <h1 className="text-4xl">{ui.notFound.title}</h1>
          <p className="text-text-muted">{ui.notFound.text}</p>
          <ButtonLink href="/">{ui.notFound.back}</ButtonLink>
        </main>
      </body>
    </html>
  );
}
