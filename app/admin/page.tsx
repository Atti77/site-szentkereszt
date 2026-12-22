import { ArrowLeft, Info } from "lucide-react";
import Link from "next/link";
import { AdminApp } from "@/components/admin/AdminApp";
import { admin } from "@/content/admin";
import { site } from "@/content/site";

/** Demo of the office side: approval, urgent notice, newsletter preview. The data is in the browser only. */
export default function AdminPage() {
  return (
    <>
      <header className="on-dark bg-primary text-surface">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="min-w-0">
            <h1 className="text-xl text-surface">{admin.title}</h1>
            <p className="text-sm text-surface/80">{admin.subtitle}</p>
          </div>
          <Link
            href="/"
            // The static export has no prefetch file for the catch-all route, it would be a 404.
            prefetch={false}
            className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border border-surface/40 px-4 text-sm font-semibold hover:bg-surface/10"
          >
            <ArrowLeft aria-hidden="true" className="size-4" />
            {admin.backToSite}
          </Link>
        </div>
      </header>
      {/* The bottom padding leaves room for the fixed message bar. */}
      <main className="mx-auto max-w-5xl px-4 pt-4 pb-44 sm:px-5">
        <p className="mb-4 flex gap-2.5 rounded-field border border-accent bg-accent-soft px-3.5 py-2.5 text-sm">
          <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent-strong" />
          <strong className="font-semibold">{admin.demoNote}</strong>
        </p>
        <noscript>{admin.noScript}</noscript>
        <AdminApp
          events={site.content.events.items}
          places={site.content.submitEvent.places}
          categories={site.eventCategories}
        />
      </main>
    </>
  );
}
