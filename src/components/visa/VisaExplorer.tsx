"use client";

import { useMemo, useState } from "react";
import { Search, SearchX } from "lucide-react";
import type { Visa, VisaRegion } from "@/content/types";
import { VisaFlagCard } from "@/components/ui/cards";

const STEP = 16;

export function VisaExplorer({ items, regions }: { items: Visa[]; regions: VisaRegion[] }) {
  const [q, setQ] = useState("");
  const [region, setRegion] = useState<"All" | VisaRegion>("All");
  const [limit, setLimit] = useState(STEP);

  const shown = useMemo(() => {
    const n = q.trim().toLowerCase();
    return items
      .filter((v) => (region === "All" || v.region === region || (region === "Schengen" && v.schengen)) && (!n || v.country.toLowerCase().includes(n)))
      .sort((a, b) => a.country.localeCompare(b.country));
  }, [items, q, region]);

  const pickRegion = (r: "All" | VisaRegion) => { setRegion(r); setLimit(STEP); };

  return (
    <div>
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <label className="flex min-h-12 items-center gap-3 rounded-2xl border border-[#efe3d4] bg-white px-4 transition focus-within:border-red focus-within:ring-4 focus-within:ring-red/10 lg:w-80">
          <Search size={17} className="shrink-0 text-red" aria-hidden />
          <span className="sr-only">Search country</span>
          <input type="search" value={q} onChange={(e) => { setQ(e.target.value); setLimit(STEP); }} placeholder="Search country" className="w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted" />
        </label>
        <div role="group" aria-label="Filter by region" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 lg:mx-0 lg:px-0">
          {(["All", ...regions] as const).map((r) => (
            <button key={r} aria-pressed={region === r} onClick={() => pickRegion(r)} className={`min-h-11 shrink-0 cursor-pointer rounded-full px-4 font-display text-[13.5px] font-semibold transition ${region === r ? "bg-yellow text-black shadow-sm" : "border border-[#efe3d4] bg-white text-ink-soft hover:border-yellow"}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <p role="status" className="mt-5 text-[13px] text-muted">{shown.length} {shown.length === 1 ? "country" : "countries"}</p>
      <div className="mt-3 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {shown.slice(0, limit).map((v) => <VisaFlagCard key={v.slug} v={v} />)}
      </div>
      {!shown.length && (
        <div className="rounded-2xl border border-dashed border-line bg-white p-10 text-center">
          <SearchX size={34} className="mx-auto text-red" aria-hidden />
          <p className="mt-3 font-display text-lg text-ink">No country matches "{q}"</p>
          <p className="mt-1 text-sm">We may still be able to help. Send us a message with your destination.</p>
        </div>
      )}
      {shown.length > limit && (
        <div className="mt-8 text-center">
          <button onClick={() => setLimit((l) => l + STEP * 2)} className="btn btn-outline cursor-pointer">Show more countries ({shown.length - limit} more)</button>
        </div>
      )}
    </div>
  );
}
