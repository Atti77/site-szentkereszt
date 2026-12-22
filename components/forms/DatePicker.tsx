"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { fieldClass, type FieldControlProps } from "@/components/forms/fields";
import { ui } from "@/content/ui";
import { addDays, addMonths, formatDate, monthGrid, weekday } from "@/lib/dates";
import { t } from "@/lib/i18n";

const FULL_DATE: Intl.DateTimeFormatOptions = {
  year: "numeric",
  month: "long",
  day: "numeric",
  weekday: "long",
};
const ANY_MONDAY = "2024-01-01";
const navClass =
  "grid size-11 place-items-center rounded-full text-primary hover:bg-surface-muted aria-disabled:cursor-not-allowed aria-disabled:opacity-30";

export function DatePicker({
  value,
  onChange,
  min,
  locale,
  controlProps,
}: {
  value: string | null;
  onChange: (iso: string) => void;
  /** First selectable day. */
  min: string;
  locale: string;
  controlProps: FieldControlProps;
}) {
  const [open, setOpen] = useState(false);
  const clamp = (iso: string) => (iso < min ? min : iso);
  const [focused, setFocused] = useState(clamp(value ?? min));
  const wrapper = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLTableElement>(null);
  const moveFocus = useRef(false);

  useEffect(() => {
    if (!open || !moveFocus.current) return;
    moveFocus.current = false;
    grid.current?.querySelector<HTMLElement>(`[data-day="${focused}"]`)?.focus();
  }, [open, focused]);

  useEffect(() => {
    if (!open) return;
    const closeOutside = (event: Event) => {
      if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  const isFirstMonth = focused.slice(0, 7) <= min.slice(0, 7);

  function toggle() {
    if (!open) {
      moveFocus.current = true;
      setFocused(clamp(value ?? min));
    }
    setOpen(!open);
  }

  function close() {
    setOpen(false);
    trigger.current?.focus();
  }

  function onGridKeyDown(event: KeyboardEvent) {
    const daysFromMonday = (weekday(focused) + 6) % 7;
    const targets: Record<string, string> = {
      ArrowLeft: addDays(focused, -1),
      ArrowRight: addDays(focused, 1),
      ArrowUp: addDays(focused, -7),
      ArrowDown: addDays(focused, 7),
      Home: addDays(focused, -daysFromMonday),
      End: addDays(focused, 6 - daysFromMonday),
      PageUp: addMonths(focused, -1),
      PageDown: addMonths(focused, 1),
    };
    const target = targets[event.key];
    if (!target) return;
    event.preventDefault();
    moveFocus.current = clamp(target) !== focused;
    setFocused(clamp(target));
  }

  return (
    <div
      ref={wrapper}
      className="relative"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) close();
      }}
    >
      {/* aria-invalid is not allowed on a button, so the error state is a data attribute. */}
      <button
        ref={trigger}
        type="button"
        id={controlProps.id}
        aria-labelledby={`${controlProps.id}-label ${controlProps.id}-value`}
        aria-describedby={controlProps["aria-describedby"]}
        aria-haspopup="dialog"
        aria-expanded={open}
        data-invalid={controlProps["aria-invalid"]}
        onClick={toggle}
        className={`${fieldClass} flex items-center justify-between gap-2 text-left data-invalid:border-2 data-invalid:border-accent-strong`}
      >
        <span id={`${controlProps.id}-value`} className={value ? "" : "text-text-muted"}>
          {value
            ? formatDate(value, locale, { year: "numeric", month: "short", day: "numeric" })
            : t(ui.datePicker.choose, locale)}
        </span>
        <CalendarDays aria-hidden="true" className="size-5 shrink-0 text-primary" />
      </button>

      {open && (
        <div
          role="dialog"
          aria-label={t(ui.datePicker.dialog, locale)}
          className="absolute top-full left-0 z-30 mt-2 w-78 max-w-full rounded-card border border-line bg-surface p-3 shadow-lg sm:max-w-none"
        >
          <div className="mb-1 flex items-center justify-between">
            <button
              type="button"
              className={navClass}
              // Not `disabled`: that would drop the keyboard focus when the first month is reached.
              aria-disabled={isFirstMonth}
              aria-label={t(ui.datePicker.previousMonth, locale)}
              onClick={() => {
                if (!isFirstMonth) setFocused(clamp(addMonths(focused, -1)));
              }}
            >
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <p aria-live="polite" className="font-heading font-bold text-primary">
              {formatDate(focused, locale, { year: "numeric", month: "long" })}
            </p>
            <button
              type="button"
              className={navClass}
              aria-label={t(ui.datePicker.nextMonth, locale)}
              onClick={() => setFocused(addMonths(focused, 1))}
            >
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </div>
          <table ref={grid} className="w-full table-fixed text-center text-sm" onKeyDown={onGridKeyDown}>
            <thead>
              <tr>
                {Array.from({ length: 7 }, (_, index) => addDays(ANY_MONDAY, index)).map((day) => (
                  <th key={day} scope="col" className="py-1 text-xs font-semibold text-text-muted">
                    <abbr title={formatDate(day, locale, { weekday: "long" })} className="no-underline">
                      {formatDate(day, locale, { weekday: "short" })}
                    </abbr>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {monthGrid(focused).map((week, index) => (
                <tr key={index}>
                  {week.map((day, column) => (
                    <td key={column} className="p-0.5">
                      {day && (
                        <button
                          type="button"
                          data-day={day}
                          tabIndex={day === focused ? 0 : -1}
                          disabled={day < min}
                          aria-pressed={day === value}
                          aria-label={formatDate(day, locale, FULL_DATE)}
                          onClick={() => {
                            onChange(day);
                            close();
                          }}
                          className="h-10 w-full rounded-field hover:bg-surface-muted disabled:cursor-not-allowed disabled:opacity-35 aria-pressed:bg-primary aria-pressed:font-bold aria-pressed:text-surface"
                        >
                          {Number(day.slice(8))}
                        </button>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
