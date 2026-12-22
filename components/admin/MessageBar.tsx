"use client";

import { useEffect, useRef } from "react";
import { CircleCheck, TriangleAlert, X } from "lucide-react";
import { admin } from "@/content/admin";

export type Message = {
  text: string;
  failed?: boolean;
  /** Takes back the last decision. */
  undo?: () => void;
  /** Where the result can be seen on the public page. */
  href?: string;
};

const actionClass = "inline-flex min-h-11 items-center font-semibold text-accent-on-dark underline hover:no-underline";

/** Result of the last action. It stays until it is closed, so nobody has to hurry with the undo. */
export function MessageBar({ message, onClose }: { message: Message | null; onClose: () => void }) {
  const box = useRef<HTMLDivElement>(null);

  // The pressed button often disappears with its card; without this the keyboard focus would be lost.
  useEffect(() => {
    if (message) box.current?.focus();
  }, [message]);

  return (
    <div role="status" className="pointer-events-none fixed inset-x-0 bottom-0 z-40 p-3 sm:p-5">
      {message && (
        <div
          ref={box}
          tabIndex={-1}
          className={`on-dark pointer-events-auto mx-auto flex max-w-2xl items-start gap-3 rounded-card py-2 pr-2 pl-4 text-surface shadow-lg outline-none ${
            message.failed ? "bg-danger" : "bg-footer"
          }`}
        >
          {message.failed ? (
            <TriangleAlert aria-hidden="true" className="mt-2.5 size-5 shrink-0" />
          ) : (
            <CircleCheck aria-hidden="true" className="mt-2.5 size-5 shrink-0" />
          )}
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-5">
            <p className="py-2 wrap-anywhere">{message.text}</p>
            {message.href && (
              <a href={message.href} className={actionClass}>
                {admin.viewOnSite}
              </a>
            )}
            {message.undo && (
              <button type="button" onClick={message.undo} className={actionClass}>
                {admin.undo}
              </button>
            )}
          </div>
          <button
            type="button"
            aria-label={admin.close}
            onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-surface/10"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
      )}
    </div>
  );
}
