"use client";

import { useEffect, useId, useRef, useState } from "react";
import { CalendarDays, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import { Floating } from "./Floating";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const DAYS = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

const pad = (n: number) => String(n).padStart(2, "0");
const toIso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromIso = (s: string) => {
  const [y, m, d] = s.split("-").map(Number);
  return y && m && d ? new Date(y, m - 1, d) : null;
};
const sameDay = (a: Date, b: Date) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const startOfToday = () => { const t = new Date(); return new Date(t.getFullYear(), t.getMonth(), t.getDate()); };

/** Pretty label: "Sat, 12 Dec 2026". */
export const formatPretty = (iso: string) => {
  const d = fromIso(iso);
  return d ? d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" }) : "";
};

/**
 * The site's own date picker. Value is an ISO date string ("2026-12-12") or "".
 * Past dates are disabled. Keyboard: arrows move by day/week, PageUp/PageDown by month, Enter picks, Escape closes.
 */
export function DatePicker({ value, onChange, id, name, placeholder = "Pick a date", label }: { value: string; onChange: (v: string) => void; id?: string; name?: string; placeholder?: string; label?: string }) {
  const auto = useId();
  const btnId = id ?? `date-${auto}`;
  const trigger = useRef<HTMLButtonElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const today = startOfToday();
  const selected = fromIso(value);
  const [focus, setFocus] = useState<Date>(selected ?? today);
  const view = new Date(focus.getFullYear(), focus.getMonth(), 1);

  const openCal = () => { setFocus(selected && selected >= today ? selected : today); setOpen(true); };
  const close = (refocus = true) => { setOpen(false); if (refocus) trigger.current?.focus(); };
  const pick = (d: Date) => { if (d < today) return; onChange(toIso(d)); close(); };

  useEffect(() => {
    if (!open) return;
    const f = requestAnimationFrame(() => grid.current?.querySelector<HTMLElement>('[data-focus="true"]')?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(f);
  }, [open, focus]);

  const move = (d: Date) => setFocus(d < today ? today : d);
  const onKeys = (e: React.KeyboardEvent) => {
    const k = e.key;
    const map: Record<string, () => Date> = {
      ArrowLeft: () => addDays(focus, -1), ArrowRight: () => addDays(focus, 1),
      ArrowUp: () => addDays(focus, -7), ArrowDown: () => addDays(focus, 7),
      PageUp: () => new Date(focus.getFullYear(), focus.getMonth() - 1, Math.min(focus.getDate(), 28)),
      PageDown: () => new Date(focus.getFullYear(), focus.getMonth() + 1, Math.min(focus.getDate(), 28)),
    };
    if (map[k]) { e.preventDefault(); move(map[k]()); }
    else if (k === "Enter" || k === " ") { e.preventDefault(); pick(focus); }
    else if (k === "Escape") { e.preventDefault(); close(); }
  };

  // Monday-first grid of 6 weeks
  const lead = (view.getDay() + 6) % 7;
  const cells = Array.from({ length: 42 }, (_, i) => new Date(view.getFullYear(), view.getMonth(), 1 - lead + i));
  const canGoBack = view > new Date(today.getFullYear(), today.getMonth(), 1);

  return (
    <div className="relative">
      <button
        ref={trigger}
        id={btnId}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-label={label ? `${label}: ${value ? formatPretty(value) : "not set"}` : undefined}
        onClick={() => (open ? close(false) : openCal())}
        onKeyDown={(e) => { if (!open && (e.key === "ArrowDown" || e.key === "Enter" || e.key === " ")) { e.preventDefault(); openCal(); } }}
        className={`input flex cursor-pointer items-center gap-2.5 text-left focus-visible:outline-none ${open ? "!border-red shadow-[0_0_0_3px_rgb(236_15_58/0.14)]" : ""}`}
      >
        <CalendarDays size={17} className="shrink-0 text-red" aria-hidden />
        <span className={`flex-1 truncate ${value ? "text-ink" : "text-muted"}`}>{value ? formatPretty(value) : placeholder}</span>
        <ChevronDown size={17} className={`shrink-0 text-muted transition ${open ? "rotate-180 text-red" : ""}`} aria-hidden />
      </button>
      {name && <input type="hidden" name={name} value={value} />}

      <Floating anchor={trigger} open={open} onClose={() => close(false)} minWidth={300} maxHeight={420} fitBelow={420}>
        <div role="dialog" aria-label="Choose a date" className="p-3.5">
          <div className="flex items-center justify-between">
            <button type="button" aria-label="Previous month" disabled={!canGoBack} onClick={() => setFocus(new Date(view.getFullYear(), view.getMonth() - 1, 1) < today ? today : new Date(view.getFullYear(), view.getMonth() - 1, 1))} className="grid size-9 cursor-pointer place-items-center rounded-full text-ink hover:bg-cream disabled:cursor-default disabled:opacity-30 disabled:hover:bg-transparent"><ChevronLeft size={18} /></button>
            <p aria-live="polite" className="font-display text-[15px] font-bold text-ink">{MONTHS[view.getMonth()]} {view.getFullYear()}</p>
            <button type="button" aria-label="Next month" onClick={() => setFocus(new Date(view.getFullYear(), view.getMonth() + 1, 1))} className="grid size-9 cursor-pointer place-items-center rounded-full text-ink hover:bg-cream"><ChevronRight size={18} /></button>
          </div>
          <div className="mt-2 grid grid-cols-7 text-center text-[11px] font-semibold uppercase tracking-wide text-muted">
            {DAYS.map((d) => <span key={d} className="py-1.5">{d}</span>)}
          </div>
          <div ref={grid} role="grid" onKeyDown={onKeys} className="grid grid-cols-7 gap-0.5">
            {cells.map((d) => {
              const out = d.getMonth() !== view.getMonth();
              const past = d < today;
              const isSel = !!selected && sameDay(d, selected);
              const isToday = sameDay(d, today);
              const isFocus = sameDay(d, focus);
              return (
                <button
                  key={d.toISOString()}
                  type="button"
                  role="gridcell"
                  tabIndex={isFocus ? 0 : -1}
                  data-focus={isFocus}
                  disabled={past}
                  aria-selected={isSel}
                  aria-label={d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                  onClick={() => pick(d)}
                  className={`relative grid h-10 cursor-pointer place-items-center rounded-xl text-[14px] transition focus-visible:outline-2 focus-visible:outline-offset-0 focus-visible:outline-red
                    ${isSel ? "bg-red font-bold text-white" : past ? "cursor-default text-[#cfc6bc]" : out ? "text-muted hover:bg-cream" : "text-ink hover:bg-cream"}`}
                >
                  {d.getDate()}
                  {isToday && !isSel && <span className="absolute bottom-1.5 size-1 rounded-full bg-red" aria-hidden />}
                </button>
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between border-t border-line pt-3">
            <button type="button" onClick={() => { onChange(""); close(); }} className="cursor-pointer rounded-lg px-2.5 py-1.5 text-[13px] font-semibold text-muted hover:bg-cream hover:text-ink">Clear</button>
            <button type="button" onClick={() => pick(today)} className="cursor-pointer rounded-lg bg-cream px-3 py-1.5 text-[13px] font-semibold text-red hover:bg-red hover:text-white">Today</button>
          </div>
        </div>
      </Floating>
    </div>
  );
}
