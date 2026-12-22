"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** The current day in the visitor's time zone. */
export function localToday(): string {
  const now = new Date();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${now.getFullYear()}-${month}-${day}`;
}

/** The visitor's current day. Null in the prerendered HTML, which may be weeks old. */
export function useToday(): string | null {
  return useSyncExternalStore(subscribe, localToday, () => null);
}
