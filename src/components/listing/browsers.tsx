"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useMemo, useState, type ReactNode } from "react";
import { Search, SearchX } from "lucide-react";
import type { Activity, Cruise, Destination, TourPackage, Visa } from "@/content/types";
import { FilterTabs, Reveal, SampleNote } from "@/components/ui/primitives";
import { ActivityCard, CruiseCard, DestinationCard, PackageCard, VisaCard } from "@/components/ui/cards";

const norm = (s: string) => s.toLowerCase().trim();
const uniq = <T,>(a: T[]) => [...new Set(a)];

function SearchBox({ value, onChange, placeholder, label }: { value: string; onChange: (v: string) => void; placeholder: string; label: string }) {
  return (
    <div className="flex w-full max-w-xl items-center gap-2 rounded-full border border-line bg-white py-1.5 pl-5 pr-1.5 shadow-card focus-within:border-red">
      <Search size={18} className="shrink-0 text-red" aria-hidden />
      <label className="sr-only" htmlFor="list-search">{label}</label>
      <input id="list-search" type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="min-h-10 w-full min-w-0 bg-transparent text-[15px] text-ink outline-none" />
    </div>
  );
}

function Empty({ onReset, what }: { onReset: () => void; what: string }) {
  return (
    <div role="status" className="col-span-full rounded-2xl border border-dashed border-line p-10 text-center">
      <SearchX size={36} className="mx-auto text-red" aria-hidden />
      <p className="mt-3 font-display text-lg text-ink-soft">No {what} match your search</p>
      <p className="mt-1 text-sm">Try a different word or clear your filters. If you can't see what you need, just ask us.</p>
      <button onClick={onReset} className="btn btn-outline mt-4">Clear filters</button>
    </div>
  );
}

function Count({ n, one, many }: { n: number; one: string; many: string }) {
  return <p role="status" className="mb-4 text-center text-[13px] text-muted">{n} {n === 1 ? one : many}</p>;
}

function Toolbar({ children }: { children: ReactNode }) {
  return <div className="mb-7 flex flex-col items-center gap-4">{children}</div>;
}

/** Keeps a filter in the URL so that filtered pages can be shared and restored. */
function useUrlFilter(key: string, fallback: string) {
  const params = useSearchParams();
  const router = useRouter();
  const value = params.get(key) ?? fallback;
  const set = (v: string) => {
    const next = new URLSearchParams(params.toString());
    if (v === fallback) next.delete(key);
    else next.set(key, v);
    const qs = next.toString();
    router.replace(qs ? `?${qs}` : "?", { scroll: false });
  };
  return [value, set] as const;
}

export function DestinationsBrowser({ items }: { items: Destination[] }) {
  const tabs = useMemo(() => ["All Destinations", ...uniq(items.map((d) => d.region))], [items]);
  const [region, setRegion] = useUrlFilter("region", "All Destinations");
  const [q, setQ] = useState(useSearchParams().get("q") ?? "");
  const shown = items.filter((d) => (region === "All Destinations" || d.region === region) && (!q.trim() || norm(`${d.name} ${d.tagline} ${d.region}`).includes(norm(q))));
  return (
    <>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search for your dream destination..." label="Search destinations" />
        <FilterTabs options={tabs} value={region} onChange={setRegion} label="Filter by region" />
      </Toolbar>
      <Count n={shown.length} one="destination" many="destinations" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {shown.map((d) => <Reveal key={d.slug}><DestinationCard d={d} /></Reveal>)}
        {!shown.length && <Empty what="destinations" onReset={() => { setQ(""); setRegion("All Destinations"); }} />}
      </div>
    </>
  );
}

const durations = ["Any Length", "Up to 5 days", "6 to 7 days", "8+ days"] as const;
const sorts = ["Soonest departure", "Price: low to high", "Price: high to low"] as const;

export function ToursBrowser({ items }: { items: TourPackage[] }) {
  const destinationsList = useMemo(() => ["All Destinations", ...uniq(items.map((p) => p.destination)).sort()], [items]);
  const [dest, setDest] = useUrlFilter("destination", "All Destinations");
  const [len, setLen] = useUrlFilter("length", "Any Length");
  const [sort, setSort] = useState<(typeof sorts)[number]>(sorts[0]);
  const [q, setQ] = useState("");
  const shown = items
    .filter((p) => (dest === "All Destinations" || p.destination === dest)
      && (len === "Any Length" || (len === "Up to 5 days" && p.days <= 5) || (len === "6 to 7 days" && p.days >= 6 && p.days <= 7) || (len === "8+ days" && p.days >= 8))
      && (!q.trim() || norm(`${p.title} ${p.destination} ${p.summary}`).includes(norm(q))))
    .sort((a, b) => (sort === sorts[0] ? a.departure.localeCompare(b.departure) : sort === sorts[1] ? a.price - b.price : b.price - a.price));
  return (
    <>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search tour packages..." label="Search tour packages" />
        <FilterTabs options={durations} value={len as (typeof durations)[number]} onChange={setLen} label="Filter by length" />
        <div className="flex w-full flex-col justify-center gap-3 sm:flex-row">
          <label className="field sm:w-64"><span className="text-xs font-medium text-ink-soft">Destination</span>
            <select className="input cursor-pointer" value={dest} onChange={(e) => setDest(e.target.value)}>{destinationsList.map((d) => <option key={d}>{d}</option>)}</select>
          </label>
          <label className="field sm:w-64"><span className="text-xs font-medium text-ink-soft">Sort by</span>
            <select className="input cursor-pointer" value={sort} onChange={(e) => setSort(e.target.value as typeof sort)}>{sorts.map((s) => <option key={s}>{s}</option>)}</select>
          </label>
        </div>
      </Toolbar>
      <Count n={shown.length} one="package" many="packages" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((p) => <Reveal key={p.slug} className="h-full"><PackageCard p={p} /></Reveal>)}
        {!shown.length && <Empty what="packages" onReset={() => { setQ(""); setDest("All Destinations"); setLen("Any Length"); }} />}
      </div>
      <SampleNote className="mt-5 justify-center" />
    </>
  );
}

export function VisasBrowser({ items }: { items: Visa[] }) {
  const tabs = useMemo(() => ["All Countries", ...uniq(items.map((v) => v.region))], [items]);
  const [region, setRegion] = useUrlFilter("region", "All Countries");
  const [q, setQ] = useState(useSearchParams().get("q") ?? "");
  const shown = items.filter((v) => (region === "All Countries" || v.region === region) && (!q.trim() || norm(`${v.country} ${v.category}`).includes(norm(q))));
  return (
    <>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search country..." label="Search visa countries" />
        <FilterTabs options={tabs} value={region} onChange={setRegion} label="Filter by region" />
      </Toolbar>
      <Count n={shown.length} one="country" many="countries" />
      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4 lg:gap-5">
        {shown.map((v) => <Reveal key={v.slug} className="h-full"><VisaCard v={v} /></Reveal>)}
        {!shown.length && <Empty what="countries" onReset={() => { setQ(""); setRegion("All Countries"); }} />}
      </div>
    </>
  );
}

export function ActivitiesBrowser({ items }: { items: Activity[] }) {
  const cats = useMemo(() => ["All Activities", ...uniq(items.map((a) => a.category))], [items]);
  const places = useMemo(() => ["All Emirates", ...uniq(items.map((a) => a.emirate))], [items]);
  const [cat, setCat] = useUrlFilter("category", "All Activities");
  const [place, setPlace] = useUrlFilter("emirate", "All Emirates");
  const [q, setQ] = useState("");
  const shown = items.filter((a) => (cat === "All Activities" || a.category === cat) && (place === "All Emirates" || a.emirate === place) && (!q.trim() || norm(`${a.name} ${a.summary} ${a.category}`).includes(norm(q))));
  return (
    <>
      <Toolbar>
        <SearchBox value={q} onChange={setQ} placeholder="Search activities..." label="Search activities" />
        <FilterTabs options={cats} value={cat} onChange={setCat} label="Filter by type" />
        <FilterTabs options={places} value={place} onChange={setPlace} label="Filter by emirate" />
      </Toolbar>
      <Count n={shown.length} one="activity" many="activities" />
      <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">
        {shown.map((a) => <Reveal key={a.slug} className="h-full"><ActivityCard a={a} /></Reveal>)}
        {!shown.length && <Empty what="activities" onReset={() => { setQ(""); setCat("All Activities"); setPlace("All Emirates"); }} />}
      </div>
      <SampleNote className="mt-5 justify-center" />
    </>
  );
}

export function CruisesBrowser({ items }: { items: Cruise[] }) {
  const tabs = useMemo(() => ["All Cruises", ...uniq(items.map((c) => c.region))], [items]);
  const [region, setRegion] = useUrlFilter("region", "All Cruises");
  const shown = items.filter((c) => region === "All Cruises" || c.region === region);
  return (
    <>
      <Toolbar><FilterTabs options={tabs} value={region} onChange={setRegion} label="Filter by region" /></Toolbar>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((c) => <Reveal key={c.slug} className="h-full"><CruiseCard c={c} /></Reveal>)}
      </div>
      <SampleNote className="mt-5 justify-center" />
    </>
  );
}
