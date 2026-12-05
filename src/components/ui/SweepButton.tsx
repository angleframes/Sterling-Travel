/*
 * From Uiverse.io by mrhyddenn - https://uiverse.io/mrhyddenn/red-stingray-4
 * MIT License, Copyright (c) mrhyddenn
 *
 * Outline pill that fills with its colour from the left on hover. Styles: .uv-sweep in globals.css.
 * Rendered as a link, because every use on this site opens a page or an app.
 */
import type { CSSProperties, ReactNode } from "react";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";

export function SweepButton({
  href, color, fill, icon, children, external = true, label, className = "",
}: {
  href: string;
  /** Border and text colour. */
  color: string;
  /** Hover fill. Defaults to `color`; pass a darker shade when white text needs more contrast. */
  fill?: string;
  icon: ReactNode;
  children: ReactNode;
  external?: boolean;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
      style={{ "--sweep": color, "--sweep-fill": fill ?? color } as CSSProperties}
      className={`uv-sweep ${className}`}
    >
      {icon}
      <span>{children}</span>
    </a>
  );
}

/** The X (Twitter) bird from the original Uiverse button. */
export function TwitterIcon({ size = 18 }: { size?: number }) {
  return (
    <svg viewBox="0 0 16 16" fill="currentColor" height={size} width={size} aria-hidden>
      <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z" />
    </svg>
  );
}

/** Brand colours. On light backgrounds WhatsApp uses its darker green so the text stays readable. */
export const sweepColors = {
  twitter: { color: "rgb(40, 144, 241)" },
  facebook: { color: "#4a8df8", fill: "#1877f2" },
  instagram: { color: "#f0609a", fill: "#d62976" },
  whatsappOnDark: { color: "#25d366", fill: "#128c4b" },
  whatsappOnLight: { color: "#128c4b", fill: "#128c4b" },
};

export function WhatsAppSweep({ href, onDark = true, children = "WhatsApp", className }: { href: string; onDark?: boolean; children?: ReactNode; className?: string }) {
  return (
    <SweepButton href={href} {...(onDark ? sweepColors.whatsappOnDark : sweepColors.whatsappOnLight)} icon={<WhatsAppIcon size={18} />} className={className}>
      {children}
    </SweepButton>
  );
}

export { FacebookIcon, InstagramIcon };
