import Link from "next/link";
import { ArrowRight, CalendarDays, Clock, MapPin, Plane, Users } from "lucide-react";
import type { Activity, Cruise, Destination, TourPackage, Visa } from "@/content/types";
import { formatDate, money } from "@/lib/format";
import { Flag, Photo } from "./primitives";

export function PackageCard({ p }: { p: TourPackage }) {
  return (
    <Link href={`/tours/${p.slug}`} className="card lift zoom group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[5/4] overflow-hidden">
        <Photo src={p.image} alt={p.title} sizes="(max-width: 640px) 90vw, 300px" />
        <span className="chip absolute left-3 top-3 bg-red text-white"><Plane size={12} aria-hidden />{p.days} Days</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <p className="eyebrow !text-[0.68rem]">{p.destination}</p>
        <h3 className="mt-1.5 text-[17px] leading-snug transition group-hover:text-red-dark">{p.title}</h3>
        <div className="mt-auto flex items-center justify-between gap-2 pt-4 text-sm">
          <span className="text-xs">{formatDate(p.departure)}</span>
          <span className="font-display text-[17px] font-semibold text-ink">{money(p.price)}</span>
        </div>
        <span className="btn btn-primary mt-3 !min-h-[42px] w-full !text-sm">Explore Details <ArrowRight size={15} aria-hidden /></span>
      </div>
    </Link>
  );
}

export function DestinationCard({ d, tall }: { d: Destination; tall?: boolean }) {
  return (
    <Link href={`/destinations/${d.slug}`} className={`zoom lift group relative block overflow-hidden rounded-[20px] shadow-card ${tall ? "aspect-[3/4.3]" : "aspect-[4/5]"}`}>
      <Photo src={d.image} alt={d.name} sizes="(max-width: 640px) 90vw, 280px" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-4 text-white">
        <h3 className="text-[23px] !text-white">{d.name}</h3>
        <p className="mt-1 line-clamp-3 text-[13px] leading-snug text-white/90">{d.tagline}</p>
        <span className="mt-2.5 flex items-center gap-1 text-[13px] font-semibold text-yellow">Explore <ArrowRight size={14} aria-hidden className="transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}

export function VisaCard({ v }: { v: Visa }) {
  return (
    <Link href={`/global-visas/${v.slug}`} className="card lift group relative flex h-full flex-col items-center overflow-hidden p-5 text-center">
      <Flag code={v.flag} name={v.country} className="relative size-[68px] rounded-full border-4 border-white object-cover shadow-card" />
      <h3 className="relative mt-3 text-[17px] transition group-hover:text-red-dark">{v.country}</h3>
      <p className="relative mt-0.5 text-xs text-muted">{v.category}</p>
      <span className="relative mt-3 flex items-center gap-1 text-xs font-semibold text-red-dark">Learn more <ArrowRight size={13} aria-hidden /></span>
    </Link>
  );
}

export function ActivityCard({ a }: { a: Activity }) {
  const off = a.wasPrice ? Math.round((1 - a.price / a.wasPrice) * 100) : 0;
  return (
    <Link href={`/activities/${a.slug}`} className="card lift zoom group flex h-full flex-col overflow-visible">
      <div className="relative aspect-[5/4] overflow-hidden rounded-t-[20px]">
        <Photo src={a.image} alt={a.name} sizes="(max-width: 640px) 90vw, 300px" />
        {off > 0 && <span className="chip absolute left-3 top-3 bg-red text-white">-{off}%</span>}
      </div>
      <div className="relative flex flex-1 flex-col p-4 pt-6">
        <span className="chip absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap bg-yellow uppercase text-black shadow-sm !text-[0.68rem]">{a.badge}</span>
        <h3 className="text-[17px] leading-snug transition group-hover:text-red-dark">{a.name}</h3>
        <p className="mt-1 flex items-center gap-1 text-xs"><Clock size={12} aria-hidden />{a.duration}</p>
        <div className="mt-3 border-b border-line pb-3 text-center">
          {a.wasPrice && <p className="text-xs text-muted line-through">From {money(a.wasPrice)}</p>}
          <p className="font-display text-xl font-semibold text-red-dark">{money(a.price)} <span className="text-xs font-normal text-body">/ {a.unit}</span></p>
        </div>
        <ul className="mt-auto grid grid-cols-3 gap-1 pt-3 text-center text-[11px] font-medium leading-tight text-ink-soft">
          {a.features.map((f) => <li key={f}>{f}</li>)}
        </ul>
      </div>
    </Link>
  );
}

export function SpecialCard({ p }: { p: TourPackage }) {
  return (
    <Link href={`/tours/${p.slug}`} className="zoom lift group relative block h-[420px] overflow-hidden rounded-[22px] shadow-card">
      <Photo src={p.image} alt={p.title} sizes="(max-width: 640px) 85vw, 300px" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      {p.badge && <span className="chip absolute left-3.5 top-3.5 bg-black/80 uppercase text-yellow !text-[0.68rem]">{p.badge}</span>}
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <h3 className="text-[22px] leading-tight !text-white">{p.title}</h3>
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

export function CruiseCard({ c }: { c: Cruise }) {
  return (
    <Link href={`/cruises/${c.slug}`} className="card lift zoom group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo src={c.image} alt={c.name} sizes="(max-width: 640px) 90vw, 400px" />
        <span className="chip absolute left-3 top-3 bg-ink text-white">{c.nights} Nights</span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="eyebrow !text-[0.68rem]">{c.region}</p>
        <h3 className="mt-1.5 text-xl transition group-hover:text-red-dark">{c.name}</h3>
        <p className="mt-2 flex items-start gap-1.5 text-[13px]"><MapPin size={14} className="mt-0.5 shrink-0 text-red" aria-hidden />{c.ports.join(" · ")}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <p className="text-xs">From <b className="block font-display text-lg font-semibold text-ink">{money(c.price)}</b></p>
          <span className="btn btn-primary !min-h-10 !py-2 !text-sm">View <ArrowRight size={14} aria-hidden /></span>
        </div>
      </div>
    </Link>
  );
}
