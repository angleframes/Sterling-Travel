"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, Menu, Phone, Sparkles, X } from "lucide-react";
import { enquiryHref, nav, site, telHref, whatsappHref } from "@/config/site";
import { NamedIcon, WhatsAppIcon } from "@/components/ui/icons";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

function Logo({ width = 150 }: { width?: number }) {
  return <Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} priority style={{ width, height: "auto" }} />;
}

/* Where the "G" mark sits inside the 2000 x 493 logo artwork. */
const G = { x: 1680, y: 40, w: 280, h: 265 };
const FULL_W = 140;
const MARK_H = 30;

/**
 * Header logo. On phones and tablets it shows the full logo at the top of the page and,
 * once you scroll, zooms into the "G" mark so it never sits over the content; it
 * zooms back out when you return to the top. On dark heroes it uses the light-text version.
 */
function HeaderLogo({ compact, light }: { compact: boolean; light: boolean }) {
  const k = MARK_H / G.h;
  const imgW = compact ? 2000 * k : FULL_W;
  const shift = compact ? `translate(${-G.x * k}px, ${-G.y * k}px)` : "translate(0, 0)";
  const ease = "0.55s cubic-bezier(0.65, 0, 0.35, 1)";
  return (
    <span
      className={`relative block overflow-hidden transition-[width,height,padding,background-color,box-shadow] ${compact ? "glass-pill rounded-full p-[7px]" : "p-0"}`}
      style={{ width: compact ? G.w * k + 14 : FULL_W, height: compact ? MARK_H + 14 : FULL_W * (493 / 2000), transitionDuration: "0.55s", transitionTimingFunction: "cubic-bezier(0.65, 0, 0.35, 1)" }}
    >
      <span className="relative block size-full overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={`${process.env.NEXT_PUBLIC_BASE_PATH || ""}${light && !compact ? "/brand/sterling-logo-light.png" : "/brand/sterling-logo.webp"}`}
          alt={`${site.legalName} logo`}
          width={2000}
          height={493}
          className="absolute left-0 top-0 max-w-none"
          style={{ width: imgW, height: "auto", transform: shift, transition: `width ${ease}, transform ${ease}` }}
        />
      </span>
    </span>
  );
}

/** Centred dark glass capsule: spaced uppercase links, with the white "Plan my trip" pill at the end. */
function DesktopNav({ path }: { path: string }) {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setOpen(null), [path]);
  return (
    <nav aria-label="Main" className="nav-capsule hidden items-center gap-0.5 rounded-full p-1.5 xl:flex">
      <ul className="flex items-center">
        {nav.map((item) => {
          const active = isActive(path, item.href);
          return (
            <li key={item.href} className="relative" onMouseEnter={() => item.children && setOpen(item.label)} onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && setOpen(null)}>
              <div className={`flex h-11 items-center rounded-full transition ${active ? "bg-red-tint shadow-[inset_0_0_0_1px_rgb(236_15_58/0.18)]" : "hover:bg-white/80"}`}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-full items-center font-display text-[12px] font-semibold uppercase tracking-[0.16em] transition ${item.children ? "pl-4 pr-1" : "px-4"} ${active ? "text-red" : "text-ink-soft hover:text-red"}`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button type="button" aria-label={`Show ${item.label} links`} aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className="mr-2 grid size-6 cursor-pointer place-items-center rounded-full text-muted hover:text-red">
                    <ChevronDown size={13} className={open === item.label ? "rotate-180 transition" : "transition"} />
                  </button>
                )}
              </div>
              {item.children && open === item.label && (
                <div className="absolute left-1/2 top-full z-20 w-64 -translate-x-1/2 pt-3">
                  <ul className="pop-in nav-capsule overflow-hidden rounded-2xl p-2">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={`block rounded-xl px-3.5 py-2.5 text-[14px] transition hover:bg-white hover:text-red ${path === c.href ? "font-semibold text-red" : "text-ink-soft"}`}>{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
      <Link href={enquiryHref()} className="ml-1 flex h-11 items-center gap-2 rounded-full bg-gradient-to-b from-[#f53458] to-[#d60a30] px-5 font-display text-[12px] font-bold uppercase tracking-[0.14em] text-white shadow-[0_6px_16px_rgb(236_15_58/0.35),inset_0_1px_0_rgb(255_255_255/0.5)] transition hover:from-[#e81e46] hover:to-[#b8082a]">
        Plan my trip <ArrowRight size={14} aria-hidden />
      </Link>
    </nav>
  );
}

function MobileMenu({ path, onClose }: { path: string; onClose: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);
  return (
    <div className="fixed inset-0 z-[60] xl:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
      <button aria-label="Close menu" onClick={onClose} className="absolute inset-0 cursor-default bg-night/35 backdrop-blur-[2px]" tabIndex={-1} />
      <div className="pop-in glass-panel absolute inset-x-2 top-2 max-h-[calc(100%-1rem)] overflow-y-auto rounded-3xl">
        <div className="flex items-center justify-between gap-3 border-b border-white/70 px-4 py-3">
          <Logo width={130} />
          <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="glass-pill grid size-11 cursor-pointer place-items-center rounded-full text-ink"><X size={20} /></button>
        </div>
        <ul className="grid grid-cols-2 gap-2 p-4">
          {nav.map((item) => (
            <li key={item.href} className={item.children ? "col-span-2" : ""}>
              <div className={`flex items-stretch rounded-2xl ${isActive(path, item.href) ? "glass-pill !border-red/40" : "border border-white/70 bg-white/40"}`}>
                <Link href={item.href} onClick={onClose} className="flex flex-1 items-center gap-3 px-3.5 py-3 font-display text-[15px] font-semibold text-ink-soft">
                  <span className="glass-pill grid size-9 place-items-center rounded-xl text-red"><NamedIcon name={item.icon} size={17} /></span>
                  {item.label}
                </Link>
                {item.children && (
                  <button onClick={() => setExpanded(expanded === item.label ? null : item.label)} aria-expanded={expanded === item.label} aria-label={`Show ${item.label} links`} className="grid w-12 cursor-pointer place-items-center text-muted">
                    <ChevronDown size={18} className={expanded === item.label ? "rotate-180 transition" : "transition"} />
                  </button>
                )}
              </div>
              {item.children && expanded === item.label && (
                <ul className="mt-1 grid grid-cols-2 gap-1 px-1">
                  {item.children.map((c) => (
                    <li key={c.href}><Link href={c.href} onClick={onClose} className="block rounded-lg px-3 py-2 text-[13.5px] text-ink-soft hover:bg-white/70">{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="flex gap-2 border-t border-white/70 p-4">
          <Link href={enquiryHref()} onClick={onClose} className="btn btn-primary flex-1">Plan My Trip</Link>
          <a href={whatsappHref()} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" className="btn !size-[46px] !min-h-0 !p-0 bg-[#25d366]/90 text-white"><WhatsAppIcon /></a>
          <a href={telHref} aria-label="Call us" className="btn btn-dark !size-[46px] !min-h-0 !p-0"><Phone size={18} /></a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [y, setY] = useState(0);
  const [small, setSmall] = useState(false);
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => { setY(window.scrollY); setScrolled(window.scrollY > 8); };
    const mq = window.matchMedia("(max-width: 1279px)");
    const size = () => setSmall(mq.matches);
    on();
    size();
    window.addEventListener("scroll", on, { passive: true });
    mq.addEventListener("change", size);
    return () => { window.removeEventListener("scroll", on); mq.removeEventListener("change", size); };
  }, []);
  // Visa country pages open on a dark hero: use the light-text logo until you scroll past it.
  const darkHero = /^\/visa\/[^/]+\/?$/.test(path) && y < 380;
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-gradient-to-r from-red via-[#f2503a] to-yellow text-white">
        <p className="wrap flex min-h-9 items-center justify-center gap-2 py-1 text-center text-[12.5px] font-medium">
          <Sparkles size={14} aria-hidden />
          <span>Planning for Onam, Christmas or the summer break? <Link href="/special-tours" className="font-semibold underline underline-offset-2">See seasonal offers</Link></span>
        </p>
      </div>
      {/* No full-width bar: logo left, floating capsule centred, contact right.
          Once you scroll, a soft frosted layer fades in behind the row so page text never shows through around the capsule. */}
      <div aria-hidden className={`header-frost pointer-events-none absolute inset-x-0 top-full -mt-[76px] h-[92px] transition-opacity duration-300 ${scrolled ? "opacity-100" : "opacity-0"} ${darkHero ? "header-frost-dark" : ""}`} />
      <div className="relative mx-auto grid h-[76px] max-w-[1440px] grid-cols-[1fr_auto] items-center gap-4 px-4 md:px-6 xl:grid-cols-[1fr_auto_1fr]">
        <Link href="/" aria-label={`${site.name} home`} className="justify-self-start py-2"><HeaderLogo compact={small && y > 40} light={darkHero} /></Link>
        <DesktopNav path={path} />
        <div className="flex items-center gap-2.5 justify-self-end">
            <a href={telHref} className="glass-pill hidden items-center gap-2 rounded-full py-1.5 pl-1.5 pr-4 text-[13px] lg:flex">
              <span className="grid size-9 place-items-center rounded-full bg-red text-white"><Phone size={15} /></span>
              <span className="leading-tight"><span className="block text-[11px] text-muted">Talk to an expert</span><b className="font-display text-ink">{site.phone.display}</b></span>
            </a>
            <Link href={enquiryHref()} className="btn btn-primary hidden !min-h-[42px] !px-4 !text-[14px] sm:inline-flex xl:!hidden">Plan My Trip</Link>
            <a href={telHref} aria-label="Call us" className="glass-pill grid size-11 place-items-center rounded-full text-red lg:hidden"><Phone size={18} /></a>
            <button onClick={() => setMenu(true)} aria-label="Open navigation menu" aria-expanded={menu} className="glass-pill grid size-11 cursor-pointer place-items-center rounded-full text-ink xl:hidden"><Menu size={22} /></button>
        </div>
      </div>
      {menu && <MobileMenu path={path} onClose={() => setMenu(false)} />}
    </header>
  );
}
