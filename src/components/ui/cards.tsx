import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronRight, Phone, Plane, Users } from "lucide-react";
import type { Destination, TourPackage, Visa } from "@/content/types";
import { formatDate, money } from "@/lib/format";
import { Flag, Photo } from "./primitives";

export function PackageCard({ p }: { p: TourPackage }) {
  return (
    <Link href={`/tours/${p.slug}`} className="card lift zoom group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Photo src={p.image} alt={p.title} sizes="(max-width: 640px) 90vw, 300px" />
        {p.badge && <span className="chip absolute left-3 top-3 bg-yellow uppercase text-black !text-[0.66rem]">{p.badge}</span>}
        <span className="chip absolute bottom-3 left-3 bg-black/70 text-white">{p.days}D &amp; {p.nights}N</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[16.5px] leading-snug transition group-hover:text-red">{p.title}</h3>
        <p className="mt-1.5 flex items-center gap-1.5 text-[13px]"><Plane size={13} className="text-red" aria-hidden />{p.destination}<span className="text-muted">· {formatDate(p.departure)}</span></p>
        <div className="mt-auto flex items-end justify-between gap-2 border-t border-dashed border-line pt-3.5">
          <p className="text-xs text-muted">Starts at<b className="block font-display text-lg text-ink">{money(p.price)}<span className="text-xs font-normal text-muted"> /person</span></b></p>
          <span className="glass-pill flex items-center gap-1.5 rounded-xl px-3 py-2 text-[13px] font-semibold text-red transition group-hover:text-white group-hover:[background:linear-gradient(180deg,rgb(245_52_88/0.9),rgb(214_10_48/0.92))]"><Phone size={13} aria-hidden />Callback</span>
        </div>
      </div>
    </Link>
  );
}

export function DestinationCard({ d, tall }: { d: Destination; tall?: boolean }) {
  return (
    <Link href={`/destinations/${d.slug}`} className={`zoom lift group relative block overflow-hidden rounded-[22px] border border-white/60 shadow-card ${tall ? "aspect-[3/4.3]" : "aspect-[4/5]"}`}>
      <Photo src={d.image} alt={d.name} sizes="(max-width: 640px) 90vw, 280px" />
      <div className="glass-photo absolute inset-x-0 bottom-0 p-4 pt-20">
        <h3 className="text-[21px] !text-white">{d.name}</h3>
        <p className="mt-1 line-clamp-2 text-[12.5px] leading-snug text-white/90">{d.tagline}</p>
        <span className="mt-2 flex items-center gap-1 text-[13px] font-semibold text-yellow">Explore <ArrowRight size={14} aria-hidden className="transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

/** Compact row card used in the "Popular" and "Short flights" sliders. */
export function VisaCard({ v }: { v: Visa }) {
  return (
    <Link href={`/visa/${v.slug}`} className="card lift group flex h-full flex-col p-4">
      <Flag code={v.flag} name={v.country} className="h-8 w-11 rounded-md border border-line object-cover" />
      <h3 className="mt-3 text-[16px] transition group-hover:text-red">{v.country} Visa</h3>
      <p className="mt-0.5 text-xs text-muted">{v.category}</p>
      <span className="card-foot mt-3 flex items-center justify-between border-t border-line pt-3 text-[13px] font-semibold text-ink-soft">
        {v.noVisa ? "See entry rules" : "Check requirements"}<ChevronRight size={16} className="text-yellow-dark transition group-hover:translate-x-1" aria-hidden />
      </span>
    </Link>
  );
}

/** Large flag tile used in the full country grid. */
export function VisaFlagCard({ v }: { v: Visa }) {
  return (
    <Link href={`/visa/${v.slug}`} className="card lift group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[4/3] overflow-hidden border-b border-line bg-cream">
        <Flag code={v.flag} name={v.country} className="size-full object-cover transition duration-500 group-hover:scale-105" />
        <span className="absolute right-2.5 top-2.5 grid size-8 place-items-center rounded-full bg-white/90 text-ink opacity-0 shadow transition group-hover:opacity-100"><ArrowUpRight size={16} aria-hidden /></span>
      </div>
      <div className="flex flex-1 items-start justify-between gap-2 p-3.5">
        <div>
          <h3 className="text-[15px] leading-tight">{v.country}</h3>
          <p className="mt-0.5 text-[12px] text-muted">{v.category}</p>
        </div>
        <span className="shrink-0 rounded-md bg-cream px-2 py-1 text-[10.5px] font-semibold uppercase tracking-wide text-ink-soft">{v.region === "Schengen" ? "Europe" : v.region}</span>
      </div>
    </Link>
  );
}

export function SpecialCard({ p }: { p: TourPackage }) {
  return (
    <Link href={`/tours/${p.slug}`} className="zoom lift group relative block h-[420px] overflow-hidden rounded-[22px] border border-white/60 shadow-card">
      <Photo src={p.image} alt={p.title} sizes="(max-width: 640px) 85vw, 300px" />
            {p.badge && <span className="chip absolute left-3.5 top-3.5 bg-black/80 uppercase text-yellow !text-[0.68rem]">{p.badge}</span>}
      <div className="glass-photo absolute inset-x-0 bottom-0 p-5 pt-24">
        <h3 className="text-[20px] leading-tight !text-white">{p.title}</h3>
        <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-yellow">Fixed Departures</p>
        <ul className="mt-2.5 space-y-1 text-[13px] text-white/90">
          <li className="flex items-center gap-2"><CalendarDays size={14} aria-hidden />{p.nights}N/{p.days}D Package</li>
          <li className="flex items-center gap-2"><Users size={14} aria-hidden />Group Departure</li>
        </ul>
        <div className="mt-4 flex items-end justify-between border-t border-white/25 pt-3">
          <p className="text-xs text-white/80">From<b className="block font-display text-xl font-semibold text-yellow">{money(p.price)}</b></p>
          <span className="grid size-10 place-items-center rounded-full border border-white/40 transition group-hover:bg-red"><ArrowRight size={16} aria-hidden /></span>
        </div>
      </div>
    </Link>
  );
}
