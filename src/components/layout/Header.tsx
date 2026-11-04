"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Mail, Menu, Minus, Phone, Plus, Search, X } from "lucide-react";
import { mailHref, nav, site, telHref, whatsappHref } from "@/config/site";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";

const isActive = (path: string, href: string) => (href === "/" ? path === "/" : path === href || path === `${href}/` || path.startsWith(`${href}/`));
const mobileLinks = [...nav, { label: "Contact Us", href: "/contact", icon: "headset", children: undefined }];

function Logo({ width }: { width: number }) {
  return <Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} priority className="h-auto transition-[width] duration-300" style={{ width }} />;
}

function DesktopNav({ path }: { path: string }) {
  const [open, setOpen] = useState<string | null>(null);
  useEffect(() => setOpen(null), [path]);
  return (
    <nav aria-label="Main" className="hidden flex-1 justify-center xl:flex">
      <ul className="flex items-center gap-0.5">
        {nav.map((item) => {
          const active = isActive(path, item.href);
          return (
            <li key={item.href} className="relative" onMouseEnter={() => item.children && setOpen(item.label)} onMouseLeave={() => setOpen(null)} onKeyDown={(e) => e.key === "Escape" && setOpen(null)}>
              <div className="group relative flex items-center px-2.5 py-2">
                <Link href={item.href} aria-current={active ? "page" : undefined} className={`whitespace-nowrap font-display text-[14.5px] font-medium tracking-[0.01em] transition-colors ${active ? "text-ink" : "text-ink/75 hover:text-ink"}`}>
                  {item.label}
                </Link>
                {item.children && (
                  <button type="button" aria-label={`Show ${item.label} links`} aria-expanded={open === item.label} onClick={() => setOpen(open === item.label ? null : item.label)} className="-mr-1 ml-0.5 grid size-6 cursor-pointer place-items-center rounded-full text-ink/55 transition hover:text-red-dark">
                    <ChevronDown size={13} className={`transition-transform ${open === item.label ? "rotate-180" : ""}`} aria-hidden />
                  </button>
                )}
                <span className={`nav-underline absolute inset-x-2.5 bottom-0.5 h-[2px] rounded-full ${active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"}`} aria-hidden />
              </div>
              {item.children && open === item.label && (
                <div className="absolute left-1/2 top-full z-20 w-60 -translate-x-1/2 pt-2.5">
                  <ul className="nav-panel rounded-2xl p-2 text-white">
                    {item.children.map((c) => (
                      <li key={c.href}>
                        <Link href={c.href} className={`group/item flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] transition hover:bg-white/10 hover:text-yellow ${isActive(path, c.href) && path.replace(/\/$/, "") === c.href ? "text-yellow" : ""}`}>
                          {c.label}
                          <ArrowUpRight size={14} className="opacity-0 transition group-hover/item:opacity-100" aria-hidden />
                        </Link>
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

function SearchPanel({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  return (
    <div className="wrap pb-3">
      <form role="search" onKeyDown={(e) => e.key === "Escape" && onClose()} onSubmit={(e) => { e.preventDefault(); onClose(); router.push(`/search${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ""}`); }} className="ml-auto flex max-w-xl items-center gap-2 rounded-full border border-black/10 bg-white py-1 pl-5 pr-1 focus-within:border-red">
        <Search size={17} className="shrink-0 text-red" aria-hidden />
        <label htmlFor="site-search" className="sr-only">Search the site</label>
        <input ref={ref} id="site-search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search destinations, tours, visas..." className="min-h-10 w-full min-w-0 bg-transparent text-[15px] text-ink outline-none" />
        <button type="submit" className="btn btn-primary !min-h-9 !px-4 !py-1 !text-[13px]">Search</button>
      </form>
    </div>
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
    <div className="menu-sheet fixed inset-0 z-[60] flex flex-col overflow-y-auto text-white xl:hidden" role="dialog" aria-modal="true" aria-label="Site menu">
      <div className="flex items-center justify-between gap-3 px-4 py-3.5 md:px-6">
        <span className="rounded-xl bg-white px-3 py-2"><Logo width={126} /></span>
        <button ref={closeRef} onClick={onClose} aria-label="Close menu" className="grid size-11 cursor-pointer place-items-center rounded-full border border-white/25 transition hover:border-yellow hover:text-yellow"><X size={20} aria-hidden /></button>
      </div>
      <div className="brand-rule mx-4 md:mx-6" aria-hidden />
      <ul className="flex-1 px-4 py-2 md:px-6">
        {mobileLinks.map((item, i) => {
          const active = isActive(path, item.href);
          return (
            <li key={item.href} className="border-b border-white/10">
              <div className="flex items-center">
                <Link href={item.href} onClick={onClose} aria-current={active ? "page" : undefined} className="flex min-h-14 flex-1 items-baseline gap-3.5 py-2.5 font-display text-[21px] font-medium">
                  <span className="w-6 text-[12px] font-semibold tracking-wider text-yellow" aria-hidden>{String(i + 1).padStart(2, "0")}</span>
                  <span className={active ? "text-yellow" : ""}>{item.label}</span>
                </Link>
                {item.children && (
                  <button onClick={() => setExpanded(expanded === item.label ? null : item.label)} aria-expanded={expanded === item.label} aria-label={`Show ${item.label} links`} className="grid size-11 cursor-pointer place-items-center rounded-full text-white/80 hover:text-yellow">
                    {expanded === item.label ? <Minus size={18} aria-hidden /> : <Plus size={18} aria-hidden />}
                  </button>
                )}
              </div>
              {item.children && expanded === item.label && (
                <ul className="pb-3 pl-10">
                  {item.children.map((c) => <li key={c.href}><Link href={c.href} onClick={onClose} className="flex min-h-10 items-center text-[15px] text-white/80 hover:text-yellow">{c.label}</Link></li>)}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
      <div className="px-4 pb-6 pt-3 md:px-6">
        <div className="flex gap-2.5">
          <Link href="/enquiry" onClick={onClose} className="btn btn-primary flex-1">Plan My Trip</Link>
          <a href={whatsappHref()} aria-label="Chat on WhatsApp" target="_blank" rel="noreferrer" className="grid size-[46px] shrink-0 place-items-center rounded-full bg-yellow text-black"><WhatsAppIcon /></a>
          <a href={telHref} aria-label="Call us" className="grid size-[46px] shrink-0 place-items-center rounded-full bg-white text-black"><Phone size={18} aria-hidden /></a>
        </div>
      </div>
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setMenu(false); setSearch(false); }, [path]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className={`overflow-hidden bg-ink text-white transition-[max-height] duration-300 ${scrolled ? "max-h-0" : "max-h-10"}`}>
        <div className="wrap flex h-10 items-center justify-center gap-4 text-[12.5px] md:justify-between">
          <p className="hidden items-center gap-2 tracking-[0.04em] text-white/85 md:flex"><span className="size-1.5 rounded-full bg-yellow" aria-hidden />Holidays, visas, cruises and Umrah, planned around you</p>
          <div className="flex items-center gap-4">
            <a href={telHref} className="flex min-h-7 items-center gap-1.5 whitespace-nowrap font-medium transition hover:text-yellow"><Phone size={13} className="text-yellow" aria-hidden />{site.phone.display}</a>
            <a href={whatsappHref()} target="_blank" rel="noreferrer" className="flex min-h-7 items-center gap-1.5 font-medium transition hover:text-yellow"><WhatsAppIcon size={14} className="text-yellow" />WhatsApp</a>
            <a href={mailHref} className="hidden min-h-7 items-center gap-1.5 font-medium transition hover:text-yellow lg:flex"><Mail size={13} className="text-yellow" aria-hidden />{site.email}</a>
            {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="transition hover:text-yellow"><FacebookIcon size={13} /></a>}
            {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="transition hover:text-yellow"><InstagramIcon size={13} /></a>}
          </div>
        </div>
      </div>
      <div className={`header-glass ${scrolled ? "is-scrolled" : ""}`}>
        <div className={`wrap flex items-center gap-3 transition-[height] duration-300 ${scrolled ? "h-[62px]" : "h-[72px]"}`}>
          <Link href="/" aria-label={`${site.name} home`} className="shrink-0"><Logo width={scrolled ? 140 : 160} /></Link>
          <DesktopNav path={path} />
          <div className="ml-auto flex items-center gap-2 xl:ml-0">
            <button onClick={() => setSearch((v) => !v)} aria-label={search ? "Close search" : "Open search"} aria-expanded={search} className="hidden size-10 cursor-pointer place-items-center rounded-full border border-black/10 text-ink transition hover:border-red hover:text-red xl:grid">{search ? <X size={17} aria-hidden /> : <Search size={17} aria-hidden />}</button>
            <Link href="/search" aria-label="Search" className="grid size-11 place-items-center rounded-full border border-black/10 text-ink xl:hidden"><Search size={18} aria-hidden /></Link>
            <Link href="/contact" className="btn btn-dark hidden !min-h-10 !px-5 !py-2 !text-[13.5px] xl:inline-flex">Contact Us <ArrowUpRight size={15} className="text-yellow" aria-hidden /></Link>
            <button onClick={() => setMenu(true)} aria-label="Open navigation menu" aria-expanded={menu} className="grid size-11 cursor-pointer place-items-center rounded-full bg-ink text-white xl:hidden"><Menu size={21} aria-hidden /></button>
          </div>
        </div>
        {search && <SearchPanel onClose={() => setSearch(false)} />}
      </div>
      {menu && <MobileMenu path={path} onClose={() => setMenu(false)} />}
    </header>
  );
}
