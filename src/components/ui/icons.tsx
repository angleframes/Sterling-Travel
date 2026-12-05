import {
  BedDouble, BookOpen, Calendar, Compass, FileCheck2, Globe, Headset, Home, Map, Moon, Plane, Receipt, RefreshCw, Repeat, Route, Shield, ShieldPlus, Ship, Stamp, Star, Users, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  home: Home, map: Map, stamp: Stamp, globe: Globe, compass: Compass, ship: Ship, moon: Moon, star: Star,
  receipt: Receipt, route: Route, headset: Headset, shield: Shield, plane: Plane, repeat: Repeat, refresh: RefreshCw, calendar: Calendar,
  users: Users, book: BookOpen, hotel: BedDouble, attest: FileCheck2, insurance: ShieldPlus,
};

export function NamedIcon({ name, size = 20, className }: { name: string; size?: number; className?: string }) {
  const I = map[name] ?? Star;
  return <I size={size} className={className} aria-hidden />;
}

export function WhatsAppIcon({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" className={className} aria-hidden>
      <path d="M17.5 14.4c-.3-.1-1.7-.8-2-.9-.3-.1-.5-.1-.7.1-.2.3-.8.9-.9 1.1-.2.2-.3.2-.6.1-.3-.1-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.4-.5c.1-.2.2-.3.3-.5.1-.2 0-.4 0-.5-.1-.1-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.4s1 2.8 1.2 3c.1.2 2 3.1 4.9 4.3.7.3 1.2.5 1.6.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 1.9-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0 0-8.6 15L2 22l5.1-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2z" />
    </svg>
  );
}

export function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden>
      <path d="M14 8.5V6.7c0-.8.5-1 1-1h2V2.2L14.3 2C11.4 2 10 3.8 10 6.3v2.2H7.5V12H10v10h4V12h2.7l.4-3.5H14z" />
    </svg>
  );
}

export function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

/** Dashed flight path with a small plane, Sterling's recurring decorative motif. */
export function FlightPath({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 220 90" fill="none" className={className} aria-hidden>
      <path d="M4 84C50 84 70 44 112 44s42-34 86-34" stroke="currentColor" strokeWidth="2" strokeDasharray="6 7" strokeLinecap="round" />
      <path d="M197 3l19 6-11 3-2 11-3-9-9-2 6-9z" fill="var(--color-yellow)" />
    </svg>
  );
}
