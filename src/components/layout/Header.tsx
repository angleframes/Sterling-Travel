"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, Phone, Sparkles, X } from "lucide-react";
import { enquiryHref, nav, site, telHref, whatsappHref } from "@/config/site";
import { NamedIcon, WhatsAppIcon } from "@/components/ui/icons";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

function Logo({ width = 150 }: { width?: number }) {
  return <Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} priority style={{ width, height: "auto" }} />;
}

function DesktopNav({ path }: { path: string }) {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setOpen(null), [path]);
  return (
    <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
      <ul className="flex items-center gap-1">
        {nav.map((item) => {
          const active = isActive(path, item.href);
          return (
            <li key={item.href} className="relative" onMouseEnter={() => item.children && setOpen(item.label)} onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && setOpen(null)}>
              <div className="flex items-center">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex h-10 items-center rounded-full px-3.5 font-display text-[14.5px] font-semibold transition ${active ? "glass-pill text-red" : "text-ink-soft hover:bg-white/60 hover:text-red"}`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button type="button" aria-label={`Show ${item.label} links`} aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className="-ml-2 grid size-6 cursor-pointer place-items-center rounded-full text-muted hover:text-red">
                    <ChevronDown size={14} className={open === item.label ? "rotate-180 transition" : "transition"} />
                  </button>
                )}
              </div>
              {item.children && open === item.label && (
                <div className="absolute left-0 top-full z-20 w-64 pt-3">
                  <ul className="pop-in glass-panel overflow-hidden rounded-2xl p-2">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={`block rounded-xl px-3.5 py-2.5 text-[14px] transition hover:bg-white/80 hover:text-red ${path === c.href ? "font-semibold text-red" : "text-ink-soft"}`}>{c.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>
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
  useEffect(() => setMenu(false), [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 8);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-gradient-to-r from-red via-[#f2503a] to-yellow text-white">
        <p className="wrap flex min-h-9 items-center justify-center gap-2 py-1 text-center text-[12.5px] font-medium">
          <Sparkles size={14} aria-hidden />
          <span>Planning for Onam, Christmas or the summer break? <Link href="/special-tours" className="font-semibold underline underline-offset-2">See seasonal offers</Link></span>
        </p>
      </div>
      <div className={`glass-nav transition-shadow ${scrolled ? "is-scrolled" : ""}`}>
        <div className="wrap flex h-[72px] items-center gap-4">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0"><Logo width={146} /></Link>
          <DesktopNav path={path} />
          <div className="ml-auto flex items-center gap-2.5">
            <a href={telHref} className="hidden items-center gap-2 rounded-xl px-2 text-[13px] lg:flex">
              <span className="glass-pill grid size-9 place-items-center rounded-full text-red"><Phone size={16} /></span>
              <span className="leading-tight"><span className="block text-[11px] text-muted">Talk to an expert</span><b className="font-display text-ink">{site.phone.display}</b></span>
            </a>
            <Link href={enquiryHref()} className="btn btn-primary hidden !min-h-[42px] !px-4 !text-[14px] sm:inline-flex">Plan My Trip</Link>
            <a href={telHref} aria-label="Call us" className="glass-pill grid size-11 place-items-center rounded-full text-red lg:hidden"><Phone size={18} /></a>
            <button onClick={() => setMenu(true)} aria-label="Open navigation menu" aria-expanded={menu} className="glass-pill grid size-11 cursor-pointer place-items-center rounded-full text-ink xl:hidden"><Menu size={22} /></button>
          </div>
        </div>
      </div>
      {menu && <MobileMenu path={path} onClose={() => setMenu(false)} />}
    </header>
  );
}
