"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, Headset, Menu, Phone, Search, X } from "lucide-react";
import { nav, searchHints, site, telHref, whatsappHref } from "@/config/site";
import { FacebookIcon, InstagramIcon, NamedIcon, WhatsAppIcon } from "@/components/ui/icons";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path.startsWith(`${href}/`));

function Logo({ width = 164 }: { width?: number }) {
  return (
    <Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} priority style={{ width, height: "auto" }} />
  );
}

function HeaderSearch() {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % searchHints.length), 2400);
    return () => clearInterval(t);
  }, []);
  return (
    <form
      role="search"
      className="relative flex h-[46px] w-[218px] items-center rounded-full border border-line bg-white pl-4 pr-1 shadow-sm focus-within:border-red"
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`);
      }}
    >
      <label htmlFor="site-search" className="sr-only">Search the site</label>
      <input
        id="site-search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        className="peer w-full min-w-0 bg-transparent text-[13px] text-ink outline-none"
      />
      {!q && (
        <span className="pointer-events-none absolute left-4 whitespace-nowrap text-[13px] text-muted peer-focus:opacity-50" aria-hidden>
          Search for <b key={i} className="hint-in font-semibold text-ink">{searchHints[i]}</b>
        </span>
      )}
      <button type="submit" aria-label="Search" className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-red-tint text-red-dark transition hover:bg-red hover:text-white">
        <Search size={16} />
      </button>
    </form>
  );
}

function DesktopNav({ path }: { path: string }) {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setOpen(null), [path]);
  return (
    <nav aria-label="Main" className="flex flex-1 items-center justify-center">
      <ul className="flex items-center">
        {nav.map((item) => {
          const active = isActive(path, item.href);
          return (
            <li
              key={item.href}
              className="relative"
              onMouseEnter={() => item.children && setOpen(item.label)}
              onMouseLeave={() => setOpen(null)}
              onKeyDown={(e) => e.key === "Escape" && setOpen(null)}
            >
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`group flex w-[66px] flex-col items-center gap-1 rounded-xl py-1.5 text-center font-display text-[12.5px] font-medium transition xl:w-[70px] ${active ? "text-red-dark" : "text-ink hover:text-red-dark"}`}
              >
                <span className={`grid size-8 place-items-center rounded-full transition ${active ? "bg-red text-white" : "bg-red-tint text-red-dark group-hover:bg-red group-hover:text-white"}`}>
                  <NamedIcon name={item.icon} size={16} />
                </span>
                <span className="flex items-center gap-0.5 whitespace-nowrap">{item.label}</span>
              </Link>
              {item.children && (
                <>
                  <button
                    type="button"
                    aria-label={`Show ${item.label} links`}
                    aria-expanded={open === item.label}
                    onClick={() => setOpen(open === item.label ? null : item.label)}
                    className="absolute -right-1 -top-1 grid size-6 cursor-pointer place-items-center rounded-full text-muted hover:text-red-dark"
                  >
                    <ChevronDown size={12} className={open === item.label ? "rotate-180 transition" : "transition"} />
                  </button>
                  {open === item.label && (
                    <div className="absolute left-1/2 top-full z-20 w-56 -translate-x-1/2 pt-3">
                      <ul className="rounded-2xl border border-line bg-white p-2 shadow-lift">
                        {item.children.map((c) => (
                          <li key={c.href}>
                            <Link href={c.href} className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm transition hover:bg-red-tint hover:text-red-dark ${path === c.href ? "font-semibold text-red-dark" : "text-ink"}`}>
                              {c.label}
                              <ChevronRight size={14} />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </>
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
      <button aria-label="Close menu" onClick={onClose} className="absolute inset-0 cursor-default bg-black/55 backdrop-blur-sm" tabIndex={-1} />
      <div className="absolute inset-y-0 right-0 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-ink text-white">
        <div className="flex items-center justify-between gap-3 p-4">
          <span className="rounded-full bg-white px-4 py-2.5"><Logo width={124} /></span>
          <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 hover:bg-white/10"><X size={20} /></button>
        </div>
        <div className="mx-4 h-0.5 rounded bg-gradient-to-r from-red to-yellow" />
        <ul className="flex-1 py-2">
          {[...nav, { label: "Contact Us", href: "/contact", icon: "headset" as const, children: undefined }].map((item) => (
            <li key={item.href} className="border-b border-white/10">
              <div className="flex items-stretch">
                <Link href={item.href} onClick={onClose} className={`flex flex-1 items-center gap-3.5 px-4 py-3 font-display text-[17px] font-medium ${isActive(path, item.href) ? "text-yellow" : ""}`}>
                  <span className="grid size-10 place-items-center rounded-xl border border-white/15 bg-white/5 text-yellow"><NamedIcon name={item.icon} size={18} /></span>
                  {item.label}
                </Link>
                {item.children ? (
                  <button
                    onClick={() => setExpanded(expanded === item.label ? null : item.label)}
                    aria-expanded={expanded === item.label}
                    aria-label={`Show ${item.label} links`}
                    className="grid w-14 cursor-pointer place-items-center border-l border-white/10"
                  >
                    <ChevronDown size={18} className={expanded === item.label ? "rotate-180 transition" : "transition"} />
                  </button>
                ) : (
                  <span className="grid w-14 place-items-center text-white/40"><ChevronRight size={18} /></span>
                )}
              </div>
              {item.children && expanded === item.label && (
                <ul className="bg-white/5 py-1">
                  {item.children.map((c) => (
                    <li key={c.href}><Link href={c.href} onClick={onClose} className="block px-[70px] py-2.5 text-sm text-white/85 hover:text-yellow">{c.label}</Link></li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
        <div className="p-4">
          <p className="mb-3 text-sm text-white/70">Ready to plan your trip?</p>
          <div className="flex gap-2">
            <Link href="/enquiry" onClick={onClose} className="btn btn-yellow flex-1">Enquire Now</Link>
            <a href={whatsappHref()} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" className="grid size-[46px] place-items-center rounded-full bg-red text-white"><WhatsAppIcon /></a>
            <a href={telHref} aria-label="Call us" className="grid size-[46px] place-items-center rounded-full bg-white text-black"><Phone size={18} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [path]);
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="bg-ink text-white">
        <div className="wrap flex min-h-[46px] items-center justify-center gap-3 py-1.5 md:justify-between">
          <p className="hidden text-[13px] font-medium md:block">
            <span className="text-yellow">Sterling Travels</span> &nbsp;Holidays, visas, cruises and Umrah from the UAE
          </p>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full border border-white/25 py-1 pl-3 pr-1">
              <a href={telHref} className="flex min-h-7 items-center gap-1.5 whitespace-nowrap text-[13px] font-semibold hover:text-yellow"><Phone size={13} className="text-yellow" />{site.phone.display}</a>
              <a href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="grid size-7 place-items-center rounded-full bg-red text-white transition hover:bg-yellow hover:text-black"><WhatsAppIcon size={15} /></a>
            </div>
            {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-7 place-items-center rounded-full bg-white/10 hover:bg-red"><FacebookIcon size={13} /></a>}
            {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-7 place-items-center rounded-full bg-white/10 hover:bg-red"><InstagramIcon size={13} /></a>}
          </div>
        </div>
      </div>
      <div className="wrap mt-2.5">
        <div className="flex items-center gap-2 rounded-[22px] border border-black/5 bg-white px-4 py-2.5 shadow-nav xl:px-5">
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0"><Logo width={150} /></Link>
          <div className="hidden min-w-0 flex-1 items-center gap-2 xl:flex">
            <DesktopNav path={path} />
            <HeaderSearch />
            <Link href="/contact" className="btn btn-yellow shrink-0 !min-h-[46px] !px-4 !text-[14px]"><Headset size={16} />Contact Us</Link>
          </div>
          <div className="ml-auto flex items-center gap-2.5 xl:hidden">
            <Link href="/search" aria-label="Search" className="grid size-11 place-items-center rounded-full bg-red-tint text-red-dark"><Search size={18} /></Link>
            <a href={telHref} aria-label="Call us" className="grid size-11 place-items-center rounded-full bg-red text-white"><Phone size={18} /></a>
            <button onClick={() => setMenu(true)} aria-label="Open navigation menu" aria-expanded={menu} className="grid size-11 cursor-pointer place-items-center rounded-full text-ink hover:bg-line"><Menu size={26} /></button>
          </div>
        </div>
      </div>
      {menu && <MobileMenu path={path} onClose={() => setMenu(false)} />}
    </header>
  );
}
