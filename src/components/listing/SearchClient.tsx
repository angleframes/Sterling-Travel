"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { ArrowRight, Search, SearchX, Sparkles } from "lucide-react";
import { enquiryHref } from "@/config/site";
import { runSearch, searchIndex, type SearchItem } from "@/lib/search";
import { Photo } from "@/components/ui/primitives";

const trending = ["Dubai activities", "Europe tours", "UAE visa", "Umrah", "Cruise"];
const recommended = ["/destinations/georgia", "/tours/istanbul-cappadocia-classic", "/global-visas/schengen-area-visa", "/activities/dubai-red-dune-safari", "/cruises/gulf-long-weekend", "/umrah/by-air"];

function ResultCard({ r }: { r: SearchItem }) {
  return (
    <Link href={r.href} className="card lift zoom group flex h-full flex-col overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Photo src={r.image} alt="" sizes="(max-width: 640px) 90vw, 400px" />
        <span className="chip absolute left-3 top-3 bg-ink text-yellow">{r.type}</span>
      </div>
      <div className="flex flex-1 flex-col p-4">
        <h3 className="text-[18px] transition group-hover:text-red-dark">{r.title}</h3>
        <p className="mt-1.5 line-clamp-2 flex-1 text-sm leading-relaxed">{r.text}</p>
        <span className="mt-3 flex items-center gap-1 text-sm font-semibold text-red-dark">View <ArrowRight size={14} aria-hidden /></span>
      </div>
    </Link>
  );
}

export function SearchClient() {
  const params = useSearchParams();
  const router = useRouter();
  const urlQ = params.get("q") ?? "";
  const [q, setQ] = useState(urlQ);
  useEffect(() => setQ(urlQ), [urlQ]);
  const results = useMemo(() => runSearch(urlQ), [urlQ]);
  const recs = useMemo(() => recommended.map((h) => searchIndex.find((i) => i.href === h)).filter((x) => x !== undefined), []);
  const go = (value: string) => router.push(value.trim() ? `/search?q=${encodeURIComponent(value.trim())}` : "/search");

  return (
    <>
      <form role="search" onSubmit={(e) => { e.preventDefault(); go(q); }} className="mx-auto flex max-w-2xl items-center gap-2 glass rounded-2xl p-2 pl-4 shadow-card focus-within:border-red">
        <Search size={20} className="shrink-0 text-red" aria-hidden />
        <label htmlFor="page-search" className="sr-only">Search destinations, tours, visas or activities</label>
        <input id="page-search" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destinations, tours or activities..." className="min-h-11 w-full min-w-0 bg-transparent text-[16px] text-ink outline-none" />
        <button type="submit" aria-label="Search" className="grid size-11 shrink-0 cursor-pointer place-items-center rounded-xl bg-red text-white transition hover:bg-red-dark"><ArrowRight size={18} /></button>
      </form>
      <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
        <span className="flex items-center gap-1 text-sm"><Sparkles size={14} className="text-yellow-dark" aria-hidden />Trending:</span>
        {trending.map((t) => <button key={t} onClick={() => go(t)} className="min-h-9 cursor-pointer rounded-full border border-white/80 bg-white/55 px-3.5 backdrop-blur-md text-[13px] font-medium text-ink-soft transition hover:border-red hover:text-red-dark">{t}</button>)}
      </div>

      <div className="mt-12">
        {urlQ ? (
          results.length ? (
            <>
              <h2 role="status" className="mb-5 text-2xl">{results.length} result{results.length === 1 ? "" : "s"} for "<span className="accent">{urlQ}</span>"</h2>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{results.map((r) => <ResultCard key={r.href} r={r} />)}</div>
            </>
          ) : (
            <div role="status" className="rounded-2xl border border-dashed border-line p-10 text-center">
              <SearchX size={38} className="mx-auto text-red" aria-hidden />
              <h2 className="mt-3 text-2xl">No results for "{urlQ}"</h2>
              <p className="mt-1">Try another word or ask us directly. We may still be able to arrange it.</p>
              <Link href={enquiryHref(urlQ)} className="btn btn-primary mt-4">Ask Our Team</Link>
            </div>
          )
        ) : (
          <>
            <h2 className="mb-5 text-2xl">Recommended Experiences</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">{recs.map((r) => <ResultCard key={r.href} r={r} />)}</div>
          </>
        )}
      </div>
    </>
  );
}
