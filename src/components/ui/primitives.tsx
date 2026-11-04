"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, ChevronsRight, Home, Info } from "lucide-react";
import { site } from "@/config/site";
import { FlightPath } from "@/components/ui/icons";

/** Fills its positioned parent. If an image fails to load, a brand gradient shows instead. */
export function Photo({ src, alt, sizes = "(max-width: 768px) 100vw, 33vw", priority, className = "" }: { src: string; alt: string; sizes?: string; priority?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div role="img" aria-label={alt} className="absolute inset-0 bg-gradient-to-br from-ink to-red" />;
  return <Image src={src} alt={alt} fill sizes={sizes} priority={priority} onError={() => setFailed(true)} className={`object-cover ${className}`} />;
}

export function Flag({ code, name, className = "size-16 rounded-full object-cover shadow-card" }: { code: string; name: string; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}/flags/${code}.svg`} alt={name ? `Flag of ${name}` : ""} loading="lazy" className={className} />;
}

export function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("in");
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={`reveal ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</div>;
}

export function SectionHeading({ eyebrow, title, accent, text, center, action }: { eyebrow?: string; title: string; accent?: string; text?: string; center?: boolean; action?: ReactNode }) {
  return (
    <div className={`mb-8 flex flex-col gap-4 md:mb-10 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : "max-w-2xl"}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="h2">{title}{accent && <> <span className="accent">{accent}</span></>}</h2>
        {text && <p className="mt-3 leading-relaxed">{text}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px]">
      <ol className="flex flex-wrap items-center gap-1.5">
        <li><Link href="/" className="flex items-center gap-1 text-ink-soft hover:text-red-dark"><Home size={13} aria-hidden />Home</Link></li>
        {items.map((it) => (
          <li key={it.label} className="flex items-center gap-1.5">
            <ChevronRight size={12} className="text-muted" aria-hidden />
            {it.href ? <Link href={it.href} className="text-ink-soft hover:text-red-dark">{it.label}</Link> : <span aria-current="page" className="font-medium text-red-dark">{it.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** Interior page hero: photo on the right, fading to white behind the text. */
export function PageHero({ eyebrow, title, accent, text, image, crumbs, children }: { eyebrow?: string; title: string; accent?: string; text?: string; image: string; crumbs: { label: string; href?: string }[]; children?: ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-white pb-12 pt-[150px] md:pb-16 md:pt-[180px]">
      <div className="absolute inset-y-0 right-0 w-full md:w-[68%]">
        <Photo src={image} alt="" priority sizes="(max-width: 768px) 100vw, 70vw" />
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-white/90 to-white/80 md:bg-gradient-to-r md:from-white md:from-[34%] md:via-white/80 md:via-[58%] md:to-white/5" />
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-white to-transparent" />
      <div className="wrap relative">
        <Breadcrumbs items={crumbs} />
        <div className="mt-6 max-w-[620px]">
          {eyebrow && <p className="chip mb-4 border border-yellow bg-yellow-tint uppercase tracking-wide text-ink-soft">{eyebrow}</p>}
          <h1 className="h1">{title}{accent && <> <span className="accent">{accent}</span></>}</h1>
          <div className="mt-4 h-1 w-20 rounded bg-gradient-to-r from-red to-yellow" />
          {text && <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">{text}</p>}
          {children && <div className="mt-7">{children}</div>}
        </div>
      </div>
      <FlightPath className="pointer-events-none absolute bottom-8 right-[6%] hidden w-52 text-white/80 md:block" />
    </section>
  );
}

export function FilterTabs<T extends string>({ options, value, onChange, label }: { options: readonly T[]; value: T; onChange: (v: T) => void; label: string }) {
  return (
    <div role="group" aria-label={label} className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 md:mx-0 md:flex-wrap md:justify-center md:px-0">
      {options.map((o) => (
        <button
          key={o}
          aria-pressed={o === value}
          onClick={() => onChange(o)}
          className={`min-h-10 shrink-0 cursor-pointer rounded-full border px-5 font-display text-sm font-medium transition ${o === value ? "border-red bg-red text-white shadow-md" : "border-line bg-white text-ink-soft hover:border-red hover:text-red-dark"}`}
        >
          {o}
        </button>
      ))}
    </div>
  );
}

export function Carousel({ children, label, itemClass = "w-[82%] sm:w-[46%] lg:w-[23.5%]" }: { children: ReactNode[]; label: string; itemClass?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = ref.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => {
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);
  const move = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(el.clientWidth * 0.75, 260), behavior: "smooth" });
  };
  return (
    <div role="region" aria-roledescription="carousel" aria-label={label} className="relative">
      <div ref={ref} onScroll={update} className="no-scrollbar -mx-4 flex snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto scroll-smooth px-4 pb-8 pt-4 lg:gap-5">
        {children.map((c, i) => <div key={i} className={`shrink-0 snap-start ${itemClass}`}>{c}</div>)}
      </div>
      {!(edge.start && edge.end) && (
        <div className="mt-1 flex justify-center gap-2 lg:mt-0">
          <ArrowBtn onClick={() => move(-1)} disabled={edge.start} label={`Previous ${label}`} className={`lg:absolute lg:-left-4 lg:top-[42%] ${edge.start ? "lg:hidden" : ""}`}><ChevronLeft size={18} /></ArrowBtn>
          <ArrowBtn onClick={() => move(1)} disabled={edge.end} label={`Next ${label}`} className={`lg:absolute lg:-right-4 lg:top-[42%] ${edge.end ? "lg:hidden" : ""}`}><ChevronRight size={18} /></ArrowBtn>
        </div>
      )}
    </div>
  );
}

export function ArrowBtn({ onClick, disabled, label, className = "", children }: { onClick: () => void; disabled?: boolean; label: string; className?: string; children: ReactNode }) {
  return (
    <button onClick={onClick} disabled={disabled} aria-label={label} className={`z-10 grid size-11 cursor-pointer place-items-center rounded-full bg-white text-ink shadow-lift transition hover:bg-red hover:text-white disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white disabled:hover:text-ink ${className}`}>
      {children}
    </button>
  );
}

export function Accordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {items.map((it, i) => (
        <div key={it.q} className="rounded-2xl border border-line bg-white">
          <h3>
            <button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex min-h-14 w-full cursor-pointer items-center justify-between gap-4 p-4 text-left font-display text-[17px] font-medium text-ink-soft hover:text-red-dark">
              {it.q}
              <ChevronDown size={18} className={`shrink-0 text-red transition ${open === i ? "rotate-180" : ""}`} aria-hidden />
            </button>
          </h3>
          {open === i && <p className="px-4 pb-4 leading-relaxed">{it.a}</p>}
        </div>
      ))}
    </div>
  );
}

/** Honest label for illustrative content. Controlled by site.showSampleNotices. */
export function SampleNote({ children = "Prices shown are sample figures. We confirm the actual price in your written quote.", className = "" }: { children?: ReactNode; className?: string }) {
  if (!site.showSampleNotices) return null;
  return <p className={`flex items-start gap-1.5 text-xs text-muted ${className}`}><Info size={13} className="mt-0.5 shrink-0" aria-hidden />{children}</p>;
}

export function SubNav({ items }: { items: { label: string; href: string }[] }) {
  return (
    <nav aria-label="On this page" className="sticky top-[132px] z-30 hidden border-y border-line bg-white/95 backdrop-blur md:block xl:top-[150px]">
      <ul className="wrap no-scrollbar flex gap-1 overflow-x-auto py-2">
        {items.map((i) => (
          <li key={i.href}><a href={i.href} className="flex items-center gap-1 whitespace-nowrap rounded-full px-4 py-2 font-display text-sm font-medium text-ink-soft transition hover:bg-red-tint hover:text-red-dark"><ChevronsRight size={13} className="text-red" aria-hidden />{i.label}</a></li>
        ))}
      </ul>
    </nav>
  );
}
