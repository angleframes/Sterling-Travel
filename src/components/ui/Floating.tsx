"use client";

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode, type RefObject } from "react";
import { createPortal } from "react-dom";

const GAP = 8;

/**
 * A panel that floats under (or above) its trigger. It is rendered into <body>, so rounded,
 * clipped or animated parents never cut it off, and it follows the trigger on scroll and resize.
 */
export function Floating({
  anchor, open, onClose, children, minWidth = 0, maxHeight = 340, fitBelow = 220, className = "",
}: { anchor: RefObject<HTMLElement | null>; open: boolean; onClose: () => void; children: ReactNode; minWidth?: number; maxHeight?: number; /** Room needed below the trigger before the panel opens upward instead. */ fitBelow?: number; className?: string }) {
  const panel = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<CSSProperties>({ position: "fixed", top: 0, left: 0, visibility: "hidden" });
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useLayoutEffect(() => {
    if (!open) return;
    const place = () => {
      const a = anchor.current?.getBoundingClientRect();
      if (!a) return;
      const width = Math.max(a.width, minWidth);
      const left = Math.min(Math.max(8, a.left), window.innerWidth - width - 8);
      const below = window.innerHeight - a.bottom - GAP - 8;
      const above = a.top - GAP - 8;
      // Flip above the trigger when the panel's real height does not fit below.
      const needed = Math.min(maxHeight, panel.current?.scrollHeight || maxHeight, fitBelow);
      const up = below < needed && above > below;
      setStyle({
        position: "fixed",
        left,
        width,
        maxHeight: Math.min(maxHeight, up ? above : below),
        ...(up ? { bottom: window.innerHeight - a.top + GAP } : { top: a.bottom + GAP }),
      });
    };
    place();
    window.addEventListener("resize", place);
    window.addEventListener("scroll", place, true);
    return () => {
      window.removeEventListener("resize", place);
      window.removeEventListener("scroll", place, true);
    };
  }, [open, anchor, minWidth, maxHeight, fitBelow]);

  useEffect(() => {
    if (!open) return;
    const down = (e: PointerEvent) => {
      const t = e.target as Node;
      if (!panel.current?.contains(t) && !anchor.current?.contains(t)) onClose();
    };
    document.addEventListener("pointerdown", down);
    return () => document.removeEventListener("pointerdown", down);
  }, [open, onClose, anchor]);

  if (!open || !mounted) return null;
  return createPortal(
    <div ref={panel} style={style} className={`pop-in z-[80] flex flex-col overflow-y-auto overscroll-contain rounded-2xl border border-[#efe3d4] bg-white text-ink shadow-[0_22px_60px_rgb(40_20_5/0.18)] ${className}`}>
      {children}
    </div>,
    document.body,
  );
}
