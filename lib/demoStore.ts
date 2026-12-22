"use client";

import { useSyncExternalStore } from "react";
import { sampleSubmissions } from "@/content/demo";
import type { Cancellation, Participation, SiteEvent, Submission, UrgentNotice } from "@/lib/types";

/**
 * The "database" of the demo: localStorage of the visitor's browser. Nothing leaves the device,
 * so a submitted event is only visible in the browser it was submitted in.
 */
export type DemoState = { submissions: Submission[]; urgent: UrgentNotice | null; cancellations: Cancellation[] };

const KEY = "szentkereszt-demo-v1";
const initialState: DemoState = { submissions: sampleSubmissions, urgent: null, cancellations: [] };
const listeners = new Set<() => void>();

let cachedRaw: string | null = null;
let cachedState = initialState;

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const isText = (value: unknown) => typeof value === "string" || (isObject(value) && "hu" in value && Object.values(value).every((text) => typeof text === "string"));
const isDate = (value: unknown) =>
  typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(Date.parse(value));

// A damaged entry must not break the public page, so everything that is rendered is checked.
function isSubmission(value: unknown): value is Submission {
  return (
    isObject(value) &&
    [value.id, value.category, value.time, value.organizer, value.contact].every((item) => typeof item === "string") &&
    [value.title, value.description, value.place].every(isText) &&
    isDate(value.date) &&
    typeof value.paid === "boolean" &&
    typeof value.registration === "boolean" &&
    [0, 1, 2, 3].includes(value.repeat as number) &&
    (value.image === undefined || typeof value.image === "string") &&
    (value.status === "pending" || value.status === "approved")
  );
}

function isUrgentNotice(value: unknown): value is UrgentNotice {
  return (
    isObject(value) &&
    typeof value.title === "string" &&
    typeof value.text === "string" &&
    typeof value.publishedAt === "number" &&
    !Number.isNaN(new Date(value.publishedAt).getTime())
  );
}

function isCancellation(value: unknown): value is Cancellation {
  return (
    isObject(value) &&
    typeof value.eventId === "string" &&
    value.eventId.length > 0 &&
    isDate(value.date) &&
    (value.reason === undefined || typeof value.reason === "string")
  );
}

function parse(raw: string | null): DemoState {
  if (!raw) return initialState;
  try {
    const data: unknown = JSON.parse(raw);
    if (!isObject(data) || !Array.isArray(data.submissions)) return initialState;
    return {
      submissions: data.submissions.filter(isSubmission),
      urgent: isUrgentNotice(data.urgent) ? data.urgent : null,
      cancellations: Array.isArray(data.cancellations) ? data.cancellations.filter(isCancellation) : [],
    };
  } catch {
    return initialState;
  }
}

function read(): DemoState {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    // Storage is blocked: the page still works with the sample data.
  }
  if (raw !== cachedRaw) {
    cachedRaw = raw;
    cachedState = parse(raw);
  }
  return cachedState;
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Fires when another tab changes the data.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

/** Returns false when the browser refuses to store the data (full or blocked storage). */
function write(change: (state: DemoState) => DemoState): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(change(read())));
  } catch {
    return false;
  }
  listeners.forEach((listener) => listener());
  return true;
}

/** Null in the prerendered HTML and during hydration. */
export function useDemoState(): DemoState | null {
  return useSyncExternalStore(subscribe, read, () => null);
}

type ApprovedEvent = SiteEvent & { id: string; participation: Participation };

/** The accepted events for the calendar and the newsletter, without the organizer's data. */
export function approvedEvents(state: DemoState | null): ApprovedEvent[] {
  return (state?.submissions ?? [])
    .filter(({ status }) => status === "approved")
    .map(({ id, title, description, category, date, time, place, image, sample, paid, registration, repeat }) => ({
      id,
      title,
      description,
      category,
      date,
      time,
      place,
      image: image ? { src: image, alt: "" } : undefined,
      sample,
      participation: { paid, registration, repeat },
    }));
}

/** Adds the submission, or replaces the one with the same id. */
export function saveSubmission(submission: Submission): boolean {
  return write((state) => ({
    ...state,
    submissions: state.submissions.some(({ id }) => id === submission.id)
      ? state.submissions.map((item) => (item.id === submission.id ? submission : item))
      : [...state.submissions, submission],
  }));
}

export function removeSubmission(id: string): boolean {
  return write((state) => ({ ...state, submissions: state.submissions.filter((item) => item.id !== id) }));
}

export function setUrgentNotice(urgent: UrgentNotice | null): boolean {
  return write((state) => ({ ...state, urgent }));
}

export function cancelOccurrence(eventId: string, date: string, reason?: string): boolean {
  const trimmed = reason?.trim();
  const next: Cancellation = trimmed ? { eventId, date, reason: trimmed } : { eventId, date };
  return write((state) => {
    const rest = state.cancellations.filter((item) => !(item.eventId === eventId && item.date === date));
    return { ...state, cancellations: [...rest, next] };
  });
}

export function restoreOccurrence(eventId: string, date: string): boolean {
  return write((state) => ({
    ...state,
    cancellations: state.cancellations.filter((item) => !(item.eventId === eventId && item.date === date)),
  }));
}

export function resetDemo(): boolean {
  return write(() => initialState);
}

/** Not crypto.randomUUID: that is missing on plain http, e.g. when testing from a phone. */
export function newSubmissionId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}
