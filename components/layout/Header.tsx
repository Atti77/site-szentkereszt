"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Menu, Phone, X } from "lucide-react";
import { Text } from "@/components/ui/Text";
import { ui } from "@/content/ui";
import { t } from "@/lib/i18n";
import type { LocalizedText, SiteConfig } from "@/lib/types";

type MenuItem = { href: string; label: LocalizedText };
export type LanguageLink = { code: string; name: string; href: string };

export function Header({
  brand,
  phoneNumber,
  menu,
  languages,
  homeHref,
  locale,
}: {
  brand: SiteConfig["brand"];
  phoneNumber?: string;
  menu: MenuItem[];
  /** Empty when there is only one language. */
  languages: LanguageLink[];
  homeHref: string;
  locale: string;
}) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const closeOutside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  return (
    <header ref={header} className="sticky top-0 z-40 border-b border-line bg-surface">
      <div className="mx-auto flex h-17 max-w-6xl items-center justify-between gap-2 px-4 sm:gap-3 sm:px-5">
        <a href={homeHref} className="flex min-w-0 items-center gap-2.5">
          {brand.logo?.src ? (
            <Image src={brand.logo.src} alt="" width={40} height={40} className="size-10 object-contain" />
          ) : (
            <span
              aria-hidden="true"
              className="hidden size-10 shrink-0 place-items-center rounded-field bg-primary font-heading font-bold text-surface sm:grid"
            >
              {brand.initial}
            </span>
          )}
          <span className="min-w-0 leading-tight">
            <span className="block truncate font-heading text-[15px] font-bold text-primary sm:text-lg">
              <Text text={brand.name} locale={locale} />
            </span>
            <span className="hidden text-xs text-text-muted sm:block lg:hidden xl:block">
              <Text text={brand.subtitle} locale={locale} />
            </span>
          </span>
        </a>

        <nav aria-label={t(ui.mainMenu, locale)} className="hidden lg:block">
          <MenuLinks menu={menu} locale={locale} className="flex xl:gap-1" />
        </nav>

        <div className="flex shrink-0 items-center gap-1 sm:gap-2">
          {languages.length > 0 && (
            <nav aria-label={t(ui.language, locale)}>
              <ul className="flex overflow-hidden rounded-full border border-line-strong text-xs font-semibold">
                {languages.map(({ code, name, href }) => (
                  <li key={code}>
                    <a
                      href={href}
                      lang={code}
                      hrefLang={code}
                      aria-label={`${code.toUpperCase()} – ${name}`}
                      aria-current={code === locale ? "page" : undefined}
                      className="grid h-9 min-w-10 place-items-center rounded-full text-text-muted uppercase -outline-offset-3 aria-[current]:bg-primary aria-[current]:text-surface"
                    >
                      {code}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          {phoneNumber && (
            <a
              href={`tel:${phoneNumber}`}
              aria-label={t(ui.call, locale)}
              className="grid size-11 place-items-center rounded-full bg-accent-strong text-surface max-[359px]:hidden lg:hidden"
            >
              <Phone aria-hidden="true" className="size-5" />
            </a>
          )}
          <button
            ref={toggle}
            type="button"
            aria-expanded={open}
            aria-controls="main-menu"
            aria-label={t(open ? ui.closeMenu : ui.openMenu, locale)}
            onClick={() => setOpen(!open)}
            className="grid size-11 place-items-center rounded-full text-primary hover:bg-surface-muted lg:hidden"
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      {/* After the toggle button, so Tab moves from the button into the open menu. */}
      <nav
        id="main-menu"
        aria-label={t(ui.mainMenu, locale)}
        className={`${
          open ? "block" : "hidden"
        } absolute inset-x-0 top-full max-h-[calc(100dvh-4.25rem)] overflow-y-auto border-b border-line bg-surface px-5 py-3 shadow-md lg:hidden`}
      >
        <MenuLinks menu={menu} locale={locale} className="flex flex-col" onSelect={() => setOpen(false)} />
      </nav>
    </header>
  );
}

function MenuLinks({
  menu,
  locale,
  className,
  onSelect,
}: {
  menu: MenuItem[];
  locale: string;
  className: string;
  onSelect?: () => void;
}) {
  return (
    <ul className={className}>
      {menu.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            onClick={onSelect}
            className="flex min-h-11 items-center rounded-field px-2.5 text-[15px] font-medium whitespace-nowrap lg:px-2 xl:px-2.5 text-text-muted transition hover:bg-surface-muted hover:text-primary"
          >
            <Text text={item.label} locale={locale} />
          </a>
        </li>
      ))}
    </ul>
  );
}
