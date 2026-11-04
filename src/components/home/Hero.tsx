"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ChevronDown, MapPin } from "lucide-react";
import { media } from "@/content/media";
import { ArrowBtn, Photo } from "@/components/ui/primitives";

const slides = [
  { title: "Tours", sub: "Holiday packages", href: "/tours", image: media.paris },
  { title: "Visa", sub: "Global assistance", href: "/global-visas", image: media.cameraPassport },
  { title: "Attractions", sub: "UAE sightseeing", href: "/activities", image: media.safariSuv },
  { title: "UAE Visa", sub: "Visit and transit", href: "/uae-visas", image: media.passport },
  { title: "Cruise Holidays", sub: "Ocean voyages", href: "/cruises", image: media.cruiseSea },
  { title: "Umrah Packages", sub: "Spiritual journeys", href: "/umrah", image: media.kaaba },
];

export function Hero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const go = useCallback((d: number) => setI((v) => (v + d + slides.length) % slides.length), []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => go(1), 4500);
    return () => clearInterval(t);
  }, [paused, go]);

  const visible = [0, 1, 2].map((o) => slides[(i + o) % slides.length]);

  return (
    <section className="relative overflow-hidden lg:min-h-[900px]">
      <div className="photo-fade absolute inset-0">
        <Photo src={media.heroDubai} alt="" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-white/88 via-white/72 to-white/25 lg:bg-gradient-to-r lg:from-white lg:from-25% lg:via-white/80 lg:via-50% lg:to-white/5" />
      </div>
      <div className="wrap relative grid gap-8 pb-40 pt-[136px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-center lg:gap-10 lg:pb-52 lg:pt-[160px]">
        <div className="max-w-[520px]">
          <p className="chip mb-5 border border-yellow bg-yellow-tint !py-1.5 uppercase tracking-wide text-ink-soft !text-[0.8rem]"><MapPin size={15} className="text-red" aria-hidden />Your UAE Travel Partner</p>
          <h1 className="font-display text-[clamp(2.3rem,4vw,3.25rem)] uppercase leading-[1.08] tracking-tight">Travel. Explore.<br />Discover</h1>
          <div className="mt-4 h-1.5 w-24 rounded bg-gradient-to-r from-red to-yellow" />
          <p className="mt-6 text-[17px] leading-relaxed text-ink-soft md:text-lg">
            From quick UAE escapes to once-in-a-lifetime journeys, Sterling Travels takes care of the planning: holidays, visas, cruises and Umrah, all in one place.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/destinations" className="btn btn-primary !min-h-[52px] !px-7">Explore Destinations <ArrowRight size={18} aria-hidden /></Link>
            <Link href="/about" className="btn btn-white !min-h-[52px] !px-7">Discover Sterling <ArrowRight size={18} className="text-red" aria-hidden /></Link>
          </div>
        </div>

        <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={() => setPaused(false)} className="relative min-w-0" role="group" aria-roledescription="carousel" aria-label="Our services">
          <div className="grid grid-cols-2 items-center gap-4 sm:grid-cols-3 lg:grid-cols-[1.25fr_1fr_0.2fr] xl:grid-cols-[1.2fr_1fr_0.3fr]">
            {visible.map((s, idx) => (
              <Link
                key={s.title}
                href={s.href}
                tabIndex={idx === 2 ? -1 : undefined}
                aria-hidden={idx === 2 ? true : undefined}
                className={`zoom relative block overflow-hidden rounded-[22px] border border-white/60 shadow-lift ${idx === 0 ? "aspect-[3/4.2] lg:aspect-[3/4.4]" : "aspect-[3/4.2] lg:aspect-[3/4.5]"} ${idx === 2 ? "hidden opacity-70 sm:block lg:rounded-r-none" : ""}`}
              >
                <Photo src={s.image} alt={idx === 2 ? "" : s.title} sizes="(max-width: 1024px) 45vw, 340px" />
                                <div className={`glass-photo absolute inset-x-2 bottom-2 rounded-2xl p-3 lg:inset-x-2.5 lg:bottom-2.5 lg:p-4 ${idx === 2 ? "lg:hidden" : ""}`}>
                    <h2 className="text-lg !text-white md:text-[23px]">{s.title}</h2>
                    <p className="mt-0.5 text-xs md:text-sm">{s.sub}</p>
                    <span className="mt-2 hidden items-center gap-1 text-[13px] font-semibold text-yellow sm:flex">View More <ArrowRight size={14} aria-hidden /></span>
                  </div>
              </Link>
            ))}
          </div>
          <div className="mt-5 flex justify-center gap-3 lg:justify-end lg:pr-[12%]">
            <ArrowBtn onClick={() => go(-1)} label="Previous service"><ArrowLeft size={18} /></ArrowBtn>
            <ArrowBtn onClick={() => go(1)} label="Next service" className="!bg-ink !text-white hover:!bg-red"><ArrowRight size={18} /></ArrowBtn>
          </div>
        </div>
      </div>
      <a href="#departures" className="absolute bottom-28 left-1/2 hidden -translate-x-1/2 flex-col items-center text-[11px] font-semibold tracking-[0.25em] text-ink lg:flex">
        SCROLL <ChevronDown size={16} className="floaty" aria-hidden />
      </a>
    </section>
  );
}
