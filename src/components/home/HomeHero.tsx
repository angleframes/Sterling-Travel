"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { MapPin, Palmtree, Search, Stamp } from "lucide-react";
import { media } from "@/content/media";
import { visas } from "@/content/visas";
import { Flag, Photo } from "@/components/ui/primitives";
import { Select } from "@/components/ui/Select";

/** Photo tiles that float either side of the search card. Hidden on small screens. */
const tiles = [
  { src: media.kerala2, cls: "left-[2%] top-[21%] h-36 w-28", r: "-6deg" },
  { src: media.switzerland, cls: "left-[11%] top-[50%] h-28 w-40", r: "4deg" },
  { src: media.bali, cls: "left-[1%] top-[74%] h-32 w-32", r: "-3deg" },
  { src: media.japan, cls: "right-[3%] top-[19%] h-32 w-32", r: "5deg" },
  { src: media.kashmir, cls: "right-[12%] top-[47%] h-36 w-28", r: "-4deg" },
  { src: media.maldives, cls: "right-[1%] top-[73%] h-28 w-40", r: "3deg" },
];

const popular = [
  "Thailand with family", "Kashmir in winter", "Dubai visa", "Bali honeymoon", "Schengen visa", "Europe group tour",
  "Singapore with kids", "Ladakh road trip", "Maldives honeymoon", "Vietnam for a week", "Umrah", "Sri Lanka in 5 days",
];

const countryOptions = [...visas]
  .sort((a, b) => a.country.localeCompare(b.country))
  .map((v) => ({ value: v.slug, label: v.country, icon: <Flag code={v.flag} name="" className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover shadow-sm" /> }));

export function HomeHero() {
  const router = useRouter();
  const [tab, setTab] = useState<"holidays" | "visa">("holidays");
  const [q, setQ] = useState("");
  const [country, setCountry] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === "visa") router.push(country ? `/visa/${country}` : "/visa");
    else router.push(`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cream via-[#fffaf4] to-[#fffaf4] pb-10 pt-[150px] md:pb-14 md:pt-[170px]">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-24 size-[620px] -translate-x-1/2 rounded-full bg-yellow/20 blur-3xl" />
      {tiles.map((t, i) => (
        <div key={i} aria-hidden style={{ ["--r" as string]: t.r, animationDelay: `${i * 0.7}s` }} className={`drift absolute hidden overflow-hidden rounded-2xl border-4 border-white shadow-lift lg:block ${t.cls}`}>
          <Photo src={t.src} alt="" sizes="160px" />
        </div>
      ))}

      <div className="wrap relative text-center">
        <p className="inline-flex items-center gap-2 rounded-full border border-yellow/60 bg-white px-3.5 py-1.5 text-[12.5px] font-medium text-ink-soft shadow-sm">
          <MapPin size={14} className="text-red" aria-hidden />A Kerala travel team · Visa help for {visas.length} countries
        </p>
        <h1 className="mx-auto mt-5 max-w-3xl text-[clamp(2.2rem,5.2vw,3.9rem)] leading-[1.05]">
          See more of the world, <span className="script relative inline-block text-[1.22em] text-red">worry less.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-[16.5px] text-ink-soft">Holidays, visas, flights and hotels, planned by people you can actually call.</p>

        <form onSubmit={submit} className="mx-auto mt-8 max-w-2xl rounded-3xl border border-[#f0e6da] bg-white p-2.5 text-left shadow-lift">
          <div role="tablist" aria-label="What are you looking for?" className="flex gap-1 p-1">
            {([["holidays", "Holidays", Palmtree], ["visa", "Visa", Stamp]] as const).map(([id, label, I]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`flex cursor-pointer items-center gap-2 rounded-xl px-4 py-2 font-display text-sm font-semibold transition ${tab === id ? "bg-night text-white" : "text-ink-soft hover:bg-cream"}`}>
                <I size={15} aria-hidden />{label}
              </button>
            ))}
          </div>
          <div className="mt-1 flex flex-col gap-2 sm:flex-row">
            {tab === "holidays" ? (
              <label className="flex flex-1 items-center gap-3 rounded-2xl border border-transparent bg-cream/60 px-4 transition focus-within:border-red focus-within:bg-white focus-within:ring-4 focus-within:ring-red/10">
                <Search size={18} className="shrink-0 text-red" aria-hidden />
                <span className="sr-only">Where do you want to go?</span>
                <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Where do you want to go?" className="min-h-14 w-full bg-transparent text-[15px] text-ink outline-none placeholder:text-muted" />
              </label>
            ) : (
              <Select
                variant="box"
                className="flex-1"
                label="Which country's visa do you need?"
                caption="Visa for"
                placeholder="Select a country"
                icon={<Stamp size={18} aria-hidden />}
                searchable
                searchPlaceholder="Search 102 countries"
                value={country}
                onChange={setCountry}
                options={countryOptions}
              />
            )}
            <button type="submit" className="btn btn-primary !min-h-14 !rounded-2xl !px-7">{tab === "visa" ? "Check Visa" : "Search"}</button>
          </div>
        </form>
      </div>

      <div className="relative mx-auto mt-8 max-w-3xl">
        <p className="eyebrow mb-3 justify-center !text-[0.66rem] !text-muted">Popular right now</p>
        <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <ul className="marquee flex w-max gap-2.5">
            {[...popular, ...popular].map((p, i) => (
              <li key={i} aria-hidden={i >= popular.length || undefined}>
                <Link href={`/search?q=${encodeURIComponent(p.replace(/ (with|in|for|under) .*$/, ""))}`} tabIndex={i >= popular.length ? -1 : undefined} className="block whitespace-nowrap rounded-full border border-[#efe3d4] bg-white px-4 py-2 text-[13px] text-ink-soft transition hover:border-red hover:text-red">{p}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
