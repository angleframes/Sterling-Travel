"use client";

import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown, Search, X } from "lucide-react";
import { Floating } from "./Floating";

export type Option = { value: string; label: string; icon?: ReactNode; hint?: string };

/**
 * The site's own dropdown, used everywhere instead of the browser's <select>.
 * - variant "field": looks like the form inputs (.input)
 * - variant "box": a tall search-bar box with a leading icon and a small caption
 * Keyboard: arrows, Home/End, Enter to pick, Escape to close, type to jump (or to filter when searchable).
 */
export function Select({
  value, onChange, options, placeholder = "Select", label, caption, icon, searchable, searchPlaceholder = "Search", variant = "field", id, required, className = "",
}: {
  value: string;
  onChange: (v: string) => void;
  options: Option[];
  placeholder?: string;
  /** Accessible name. Use when there is no visible <label htmlFor>. */
  label?: string;
  caption?: string;
  icon?: ReactNode;
  searchable?: boolean;
  searchPlaceholder?: string;
  variant?: "field" | "box";
  id?: string;
  required?: boolean;
  className?: string;
}) {
  const auto = useId();
  const btnId = id ?? `sel-${auto}`;
  const listId = `${btnId}-list`;
  const trigger = useRef<HTMLButtonElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);
  const typed = useRef({ text: "", at: 0 });

  const shown = useMemo(() => {
    const n = q.trim().toLowerCase();
    return n ? options.filter((o) => o.label.toLowerCase().includes(n)) : options;
  }, [options, q]);
  const current = options.find((o) => o.value === value);

  const openList = () => {
    setQ("");
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setOpen(true);
  };
  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) trigger.current?.focus();
  };
  const pick = (o: Option | undefined) => {
    if (!o) return;
    onChange(o.value);
    close();
  };

  useEffect(() => {
    if (!open) return;
    // Wait a frame: the panel becomes visible only after it has been positioned.
    const f = requestAnimationFrame(() => (searchable ? searchRef.current : listRef.current)?.focus({ preventScroll: true }));
    return () => cancelAnimationFrame(f);
  }, [open, searchable]);

  useEffect(() => {
    // Scroll only the list, never the page.
    const list = listRef.current;
    const el = list?.querySelector<HTMLElement>(`[data-i="${active}"]`);
    if (!list || !el) return;
    if (el.offsetTop < list.scrollTop) list.scrollTop = el.offsetTop - 6;
    else if (el.offsetTop + el.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = el.offsetTop + el.offsetHeight - list.clientHeight + 6;
  }, [active, open]);

  const onKeys = (e: React.KeyboardEvent) => {
    const last = shown.length - 1;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive((a) => Math.min(last, a + 1)); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive((a) => Math.max(0, a - 1)); }
    else if (e.key === "Home") { e.preventDefault(); setActive(0); }
    else if (e.key === "End") { e.preventDefault(); setActive(last); }
    else if (e.key === "Enter") { e.preventDefault(); pick(shown[active]); }
    else if (e.key === "Escape" || e.key === "Tab") { if (e.key === "Escape") e.preventDefault(); close(e.key === "Escape"); }
    else if (!searchable && e.key.length === 1 && /\S/.test(e.key)) {
      const now = Date.now();
      typed.current = { text: (now - typed.current.at < 700 ? typed.current.text : "") + e.key.toLowerCase(), at: now };
      const i = shown.findIndex((o) => o.label.toLowerCase().startsWith(typed.current.text));
      if (i >= 0) setActive(i);
    }
  };

  const box = variant === "box";
  return (
    <div className={`relative ${className}`}>
      <button
        ref={trigger}
        id={btnId}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        aria-required={required || undefined}
        onClick={() => (open ? close(false) : openList())}
        onKeyDown={(e) => { if (!open && ["ArrowDown", "ArrowUp", "Enter", " "].includes(e.key)) { e.preventDefault(); openList(); } }}
        className={
          box
            ? `flex min-h-[60px] w-full cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 text-left transition focus-visible:outline-none ${open ? "border-red ring-4 ring-red/10" : "border-line hover:border-[#d9cbbb] focus-visible:border-red focus-visible:ring-4 focus-visible:ring-red/10"}`
            : `input flex cursor-pointer items-center gap-2.5 text-left focus-visible:outline-none ${open ? "!border-red shadow-[0_0_0_3px_rgb(236_15_58/0.14)]" : ""}`
        }
      >
        {icon && <span className="shrink-0 text-red">{icon}</span>}
        <span className="flex min-w-0 flex-1 flex-col">
          {caption && <span className="text-[11px] leading-tight text-muted">{caption}</span>}
          <span className={`flex min-w-0 items-center gap-2 truncate ${box ? "text-[15px] font-semibold" : "text-[0.95rem]"} ${current ? "text-ink" : "font-normal text-muted"}`}>
            {current?.icon}
            <span className="truncate">{current?.label ?? placeholder}</span>
          </span>
        </span>
        <ChevronDown size={17} className={`shrink-0 text-muted transition ${open ? "rotate-180 text-red" : ""}`} aria-hidden />
      </button>

      <Floating anchor={trigger} open={open} onClose={() => close(false)} minWidth={240}>
        {searchable && (
          <div className="flex shrink-0 items-center gap-2 border-b border-line px-3.5">
            <Search size={15} className="shrink-0 text-red" aria-hidden />
            <input
              ref={searchRef}
              value={q}
              onChange={(e) => { setQ(e.target.value); setActive(0); }}
              onKeyDown={onKeys}
              placeholder={searchPlaceholder}
              aria-label={searchPlaceholder}
              aria-controls={listId}
              aria-activedescendant={shown[active] ? `${listId}-${active}` : undefined}
              className="min-h-12 w-full bg-transparent text-[14.5px] text-ink outline-none placeholder:text-muted"
            />
            {q && <button type="button" aria-label="Clear search" onClick={() => { setQ(""); searchRef.current?.focus(); }} className="grid size-7 cursor-pointer place-items-center rounded-full text-muted hover:bg-cream"><X size={14} /></button>}
          </div>
        )}
        <ul
          ref={listRef}
          id={listId}
          role="listbox"
          tabIndex={-1}
          aria-labelledby={btnId}
          aria-activedescendant={!searchable && shown[active] ? `${listId}-${active}` : undefined}
          onKeyDown={searchable ? undefined : onKeys}
          className="no-scrollbar relative min-h-0 flex-1 overflow-y-auto overscroll-contain p-1.5 outline-none"
        >
          {shown.map((o, i) => {
            const selected = o.value === value;
            return (
              <li
                key={o.value || "__empty"}
                id={`${listId}-${i}`}
                data-i={i}
                role="option"
                aria-selected={selected}
                onPointerMove={() => setActive(i)}
                onClick={() => pick(o)}
                className={`flex cursor-pointer items-center gap-2.5 rounded-xl px-3 py-2.5 text-[14.5px] transition-colors ${i === active ? "bg-cream" : ""} ${selected ? "font-semibold text-red" : "text-ink-soft"}`}
              >
                {o.icon}
                <span className="flex-1 truncate">{o.label}</span>
                {o.hint && <span className="text-[11.5px] text-muted">{o.hint}</span>}
                {selected && <Check size={15} className="shrink-0" aria-hidden />}
              </li>
            );
          })}
          {!shown.length && <li className="px-3 py-6 text-center text-sm text-muted">No match for “{q}”</li>}
        </ul>
      </Floating>
    </div>
  );
}
