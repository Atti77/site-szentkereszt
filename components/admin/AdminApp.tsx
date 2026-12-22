"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { RotateCcw } from "lucide-react";
import { ApprovalPanel } from "@/components/admin/ApprovalPanel";
import { EventsPanel } from "@/components/admin/EventsPanel";
import { MessageBar, type Message } from "@/components/admin/MessageBar";
import { NewsletterPanel } from "@/components/admin/NewsletterPanel";
import { UrgentPanel } from "@/components/admin/UrgentPanel";
import { Button } from "@/components/ui/Button";
import { Icon, type IconName } from "@/components/ui/Icon";
import { admin } from "@/content/admin";
import { resetDemo, useDemoState } from "@/lib/demoStore";
import type { EventCategory, LocalizedText, SiteEvent } from "@/lib/types";

const TABS = [
  { id: "approval", icon: "check", label: admin.approval.tab },
  { id: "events", icon: "calendar", label: admin.events.tab },
  { id: "urgent", icon: "megaphone", label: admin.urgent.tab },
  { id: "newsletter", icon: "mail", label: admin.newsletter.tab },
] as const satisfies { id: string; icon: IconName; label: string }[];

type TabId = (typeof TABS)[number]["id"];

export function AdminApp({
  events,
  places,
  categories,
}: {
  events: SiteEvent[];
  places: LocalizedText[];
  categories: EventCategory[];
}) {
  const state = useDemoState();
  const [tab, setTab] = useState<TabId>("approval");
  const [message, setMessage] = useState<Message | null>(null);
  // A new key throws away the half-finished edits after a reset.
  const [resetCount, setResetCount] = useState(0);
  const tabList = useRef<HTMLDivElement>(null);

  if (!state) return <p className="py-10 text-center text-text-muted">{admin.loading}</p>;

  const pending = state.submissions.filter(({ status }) => status === "pending");

  function reset() {
    if (!resetDemo()) {
      setMessage({ text: admin.saveFailed, failed: true });
      return;
    }
    setResetCount((count) => count + 1);
    setTab("approval");
    setMessage({ text: admin.reset.done });
  }

  function showTab(id: TabId) {
    setTab(id);
    setMessage(null);
  }

  function onTabKeyDown(event: KeyboardEvent) {
    const current = TABS.findIndex(({ id }) => id === tab);
    const targets: Record<string, number> = {
      ArrowLeft: (current + TABS.length - 1) % TABS.length,
      ArrowRight: (current + 1) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    };
    const target = targets[event.key];
    if (target === undefined) return;
    event.preventDefault();
    showTab(TABS[target].id);
    tabList.current?.querySelectorAll<HTMLElement>('[role="tab"]')[target]?.focus();
  }

  return (
    <>
      <div
        ref={tabList}
        role="tablist"
        aria-label={admin.tabsLabel}
        onKeyDown={onTabKeyDown}
        className="mb-5 grid grid-cols-2 gap-1 rounded-card border border-line bg-surface p-1 shadow-sm sm:grid-cols-4"
      >
        {TABS.map(({ id, icon, label }) => (
          <button
            key={id}
            type="button"
            role="tab"
            id={`tab-${id}`}
            aria-selected={tab === id}
            aria-controls={`panel-${id}`}
            tabIndex={tab === id ? 0 : -1}
            onClick={() => showTab(id)}
            className="relative flex min-h-14 flex-col items-center justify-center gap-0.5 rounded-field px-1 py-2 text-[13px] font-semibold text-text-muted transition hover:bg-surface-muted aria-selected:bg-primary aria-selected:text-surface sm:min-h-12 sm:flex-row sm:gap-2 sm:text-[15px]"
          >
            <Icon name={icon} />
            {label}
            {id === "approval" && pending.length > 0 && (
              <span className="absolute top-1.5 left-1/2 ml-3 min-w-5 rounded-full bg-accent-strong px-1.5 text-center text-xs leading-5 font-bold text-surface sm:static sm:ml-0">
                {pending.length}
                <span className="sr-only"> {admin.approval.waiting}</span>
              </span>
            )}
          </button>
        ))}
      </div>

      {/* All panels stay mounted, so switching tabs does not lose what has been typed. */}
      <div key={resetCount}>
        <div role="tabpanel" id="panel-approval" aria-labelledby="tab-approval" hidden={tab !== "approval"}>
          <ApprovalPanel pending={pending} places={places} categories={categories} onMessage={setMessage} />
        </div>
        <div role="tabpanel" id="panel-events" aria-labelledby="tab-events" hidden={tab !== "events"}>
          <EventsPanel events={events} state={state} categories={categories} onMessage={setMessage} />
        </div>
        <div role="tabpanel" id="panel-urgent" aria-labelledby="tab-urgent" hidden={tab !== "urgent"}>
          <UrgentPanel published={state.urgent} onMessage={setMessage} />
        </div>
        <div role="tabpanel" id="panel-newsletter" aria-labelledby="tab-newsletter" hidden={tab !== "newsletter"}>
          <NewsletterPanel events={events} state={state} />
        </div>
      </div>

      <section className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5">
        <div>
          <h2 className="text-lg">{admin.reset.title}</h2>
          <p className="text-sm text-text-muted">{admin.reset.text}</p>
        </div>
        <Button variant="outline" onClick={reset}>
          <RotateCcw aria-hidden="true" className="size-4" />
          {admin.reset.button}
        </Button>
      </section>

      <MessageBar message={message} onClose={() => setMessage(null)} />
    </>
  );
}
