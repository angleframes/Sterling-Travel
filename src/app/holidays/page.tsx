import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen, Gift, Heart, MapPin } from "lucide-react";
import { domestic, domesticFeatured, internationalRegions, keralaForVisitors, offers, pilgrimages, tourTypes } from "@/content/holidays";
import { media } from "@/content/media";
import { Breadcrumbs, Photo, Reveal } from "@/components/ui/primitives";
import { CtaBand } from "@/components/detail/blocks";

export const metadata: Metadata = {
  title: "Holidays",
  description: "International and Indian holidays, group tours, honeymoons and pilgrimages, planned from Kerala.",
};

function PlaceChip({ name, href, hasGuide }: { name: string; href: string; hasGuide: boolean }) {
  return (
    <li>
      <Link href={href} className={`flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[13.5px] font-medium transition ${hasGuide ? "border-red/30 bg-red-tint text-red-dark hover:bg-red hover:text-white" : "border-[#efe3d4] bg-white text-ink-soft hover:border-red hover:text-red"}`}>
        {hasGuide && <BookOpen size={13} aria-hidden />}{name}
      </Link>
    </li>
  );
}

export default function HolidaysPage() {
  const total = internationalRegions.reduce((n, r) => n + r.places.length, 0);
  return (
    <>
      <section className="relative overflow-hidden bg-cream pb-14 pt-[140px] md:pt-[160px]">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <Breadcrumbs items={[{ label: "Holidays" }]} />
            <h1 className="mt-6 text-[clamp(2.2rem,5vw,3.8rem)] leading-[1.05]">Where to <span className="script text-[1.2em] text-red">next?</span></h1>
            <p className="mt-4 max-w-lg text-[17px] text-ink-soft">{total} international destinations, {domestic.length} across India, and every kind of trip in between. Pick a place to read our guide or ask for a plan.</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#international" className="btn btn-primary">International</a>
              <a href="#domestic" className="btn btn-outline">India</a>
              <a href="#styles" className="btn btn-outline">Travel styles</a>
            </div>
            <p className="mt-5 flex items-center gap-2 text-[13px] text-muted"><BookOpen size={14} className="text-red" aria-hidden />Highlighted places have a full guide. The rest open an enquiry.</p>
          </div>
          <div className="grid h-[360px] grid-cols-2 grid-rows-2 gap-3">
            <div className="relative row-span-2 overflow-hidden rounded-[24px]"><Photo src={media.switzerland2} alt="Swiss Alps" priority sizes="300px" /></div>
            <div className="relative overflow-hidden rounded-[24px]"><Photo src={media.kerala} alt="Kerala backwaters" priority sizes="300px" /></div>
            <div className="relative overflow-hidden rounded-[24px]"><Photo src={media.bali2} alt="Bali" sizes="300px" /></div>
          </div>
        </div>
      </section>

      <section id="international" className="section scroll-mt-28">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow mb-2">International holidays</p>
            <h2 className="h2">Six regions, <span className="text-red">{total} destinations</span></h2>
          </Reveal>
          <div className="mt-10 space-y-6">
            {internationalRegions.map((r, i) => (
              <Reveal key={r.name}>
                <article className="card grid overflow-hidden md:grid-cols-[260px_1fr]">
                  <div className="relative min-h-[160px]">
                    <Photo src={r.image} alt="" sizes="260px" />
                    <div className="glass-photo absolute inset-x-0 bottom-0 p-4 pt-14">
                      <p className="text-xs text-white/80">0{i + 1}</p>
                      <h3 className="text-2xl !text-white">{r.name}</h3>
                      <p className="text-xs text-white/80">{r.places.length} destinations</p>
                    </div>
                  </div>
                  <ul className="flex flex-wrap content-start gap-2 p-5 md:p-6">
                    {r.places.map((p) => <PlaceChip key={p.name} {...p} />)}
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="domestic" className="scroll-mt-28 bg-white py-14 lg:py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow mb-2">Holidays in India</p>
            <h2 className="h2">{domestic.length} Indian <span className="text-red">favourites</span></h2>
          </Reveal>
          <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {domesticFeatured.map((d) => (
              <Link key={d.name} href={d.href} className="zoom group relative block aspect-[3/4] overflow-hidden rounded-[20px]">
                <Photo src={d.image} alt={d.name} sizes="200px" />
                <div className="glass-photo absolute inset-x-0 bottom-0 p-3.5 pt-12">
                  <h3 className="text-lg !text-white">{d.name}</h3>
                  <p className="line-clamp-1 text-[12px] text-white/80">{d.text}</p>
                </div>
              </Link>
            ))}
          </div>
          <ul className="mt-6 flex flex-wrap gap-2">{domestic.map((p) => <PlaceChip key={p.name} {...p} />)}</ul>

          <Link href={keralaForVisitors.href} className="zoom group relative mt-10 flex min-h-[220px] items-end overflow-hidden rounded-[24px]">
            <Photo src={keralaForVisitors.image} alt="" sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-r from-night/85 via-night/50 to-transparent" />
            <div className="relative max-w-lg p-7">
              <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-yellow"><MapPin size={13} aria-hidden />Visiting Kerala?</p>
              <h3 className="mt-2 text-3xl !text-white">{keralaForVisitors.name}</h3>
              <p className="mt-2 text-white/85">{keralaForVisitors.text}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 font-semibold text-white">Plan a Kerala trip <ArrowRight size={16} className="transition group-hover:translate-x-1" aria-hidden /></span>
            </div>
          </Link>
        </div>
      </section>

      <section id="styles" className="section scroll-mt-28">
        <div className="wrap grid gap-6 lg:grid-cols-3">
          <div className="card p-6 lg:col-span-2">
            <h2 className="flex items-center gap-2 text-2xl"><Heart size={22} className="text-red" aria-hidden />Travel styles</h2>
            <ul className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {tourTypes.map((t) => (
                <li key={t.name}><Link href={t.href} className="group flex items-center justify-between rounded-xl border border-[#f0e6da] px-3.5 py-3 text-[14px] font-medium text-ink-soft transition hover:border-red hover:text-red">{t.name}<ArrowUpRight size={14} className="text-muted group-hover:text-red" aria-hidden /></Link></li>
              ))}
            </ul>
          </div>
          <div className="grid gap-6">
            <div className="card p-6">
              <h2 className="text-2xl">Pilgrimages</h2>
              <ul className="mt-4 grid grid-cols-2 gap-2">
                {pilgrimages.map((t) => <li key={t.name}><Link href={t.href} className="block rounded-xl bg-cream px-3.5 py-3 text-center text-[14px] font-semibold text-ink-soft hover:bg-red hover:text-white">{t.name}</Link></li>)}
              </ul>
            </div>
            <div className="rounded-[18px] bg-gradient-to-br from-red to-[#f2503a] p-6 text-white">
              <h2 className="flex items-center gap-2 text-2xl !text-white"><Gift size={22} aria-hidden />Seasonal offers</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {offers.map((t) => <li key={t.name}><Link href={t.href} className="block rounded-full bg-white/15 px-3.5 py-1.5 text-[13.5px] font-semibold hover:bg-white hover:text-red">{t.name}</Link></li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CtaBand title="Don't see your destination?" accent="Ask anyway." text="If it has an airport, we can probably get you there." about="Holiday" />
    </>
  );
}
