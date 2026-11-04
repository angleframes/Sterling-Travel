"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, BadgeCheck, ChevronRight, Compass, Globe, Headset, Mail, Map, Moon, Phone, Plane, Route, Ship, Stamp, Store } from "lucide-react";
import { mailHref, site, telHref } from "@/config/site";
import { destinations } from "@/content/destinations";
import { media } from "@/content/media";
import { visas } from "@/content/visas";
import { FacebookIcon, InstagramIcon } from "@/components/ui/icons";
import { Flag, Photo } from "@/components/ui/primitives";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const quick = [
  ["Home", "/"], ["About Us", "/about"], ["Travel Guides", "/blog"], ["Enquire", "/enquiry"], ["Contact Us", "/contact"], ["Legal", "/legal"],
] as const;
const services = [
  ["Tours", "/tours", Map], ["UAE Visa", "/uae-visas", Stamp], ["Global Visa", "/global-visas", Globe], ["Activities", "/activities", Compass], ["Cruise", "/cruises", Ship], ["Umrah", "/umrah", Moon],
] as const;
const popular = [
  ["Georgia", "georgia", media.georgia], ["Turkey", "turkey", media.turkey], ["Switzerland", "switzerland", media.switzerland],
  ["Thailand", "thailand", media.thailand], ["Europe", "italy", media.italy], ["Malaysia", "malaysia", media.malaysia],
] as const;
const assurances = [
  ["Holidays worldwide", Plane], ["UAE activities", Compass], ["Tailored routes", Route], ["Visa guidance", BadgeCheck], ["Umrah support", Moon], ["Talk to a person", Store],
] as const;

export function Footer() {
  const [tab, setTab] = useState<"trips" | "visas">("trips");
  return (
    <footer className="border-t border-line bg-paper pt-14">
      <div className="wrap">
        <div className="grid items-start gap-10 lg:grid-cols-[300px_1fr]">
          <div>
            <Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} className="h-auto w-[220px]" />
            <p className="mt-5 text-sm leading-relaxed">{site.description}</p>
            {(site.social.facebook || site.social.instagram) && (
              <div className="mt-5 flex gap-2.5">
                {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-ink text-white hover:bg-red"><FacebookIcon /></a>}
                {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-ink text-white hover:bg-red"><InstagramIcon /></a>}
              </div>
            )}
          </div>
          <div className="card p-5 md:p-7">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3 border-b border-line">
              <div role="tablist" aria-label="Footer links" className="flex gap-6">
                {([["trips", "Leisure Trips"], ["visas", "Global Visa"]] as const).map(([id, label]) => (
                  <button
                    key={id}
                    role="tab"
                    aria-selected={tab === id}
                    onClick={() => setTab(id)}
                    className={`-mb-px cursor-pointer border-b-2 pb-3 font-display font-medium transition ${tab === id ? "border-red text-red-dark" : "border-transparent text-muted hover:text-ink"}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <Link href={tab === "trips" ? "/destinations" : "/global-visas"} className="btn btn-dark mb-3 ml-auto !min-h-9 !px-4 !py-1.5 !text-xs">
                View All <ArrowRight size={14} />
              </Link>
            </div>
            <ul className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 lg:grid-cols-4">
              {tab === "trips"
                ? destinations.map((d) => (
                    <li key={d.slug}>
                      <Link href={`/destinations/${d.slug}`} className="flex items-center gap-2 text-sm text-ink-soft hover:text-red-dark">
                        <ChevronRight size={14} className="shrink-0 text-red" />{d.name}
                      </Link>
                    </li>
                  ))
                : visas.slice(0, 20).map((v) => (
                    <li key={v.slug}>
                      <Link href={`/global-visas/${v.slug}`} className="flex items-center gap-2 text-sm text-ink-soft hover:text-red-dark">
                        <Flag code={v.flag} name="" className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover shadow-sm" />{v.country}
                      </Link>
                    </li>
                  ))}
            </ul>
          </div>
        </div>

        <div className="mt-8 grid items-center gap-4 lg:grid-cols-[1fr_1fr_2fr]">
          <a href={telHref} className="card lift flex items-center gap-3.5 p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-yellow"><Phone size={20} /></span>
            <span className="min-w-0"><span className="block font-display text-ink-soft">Book by Phone</span><b className="block truncate text-sm text-ink">{site.phone.display}</b><span className="block text-xs">{site.office.hours}</span></span>
          </a>
          <a href={mailHref} className="card lift flex items-center gap-3.5 p-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-yellow"><Mail size={20} /></span>
            <span className="min-w-0"><span className="block font-display text-ink-soft">Email Us</span><b className="block truncate text-sm text-ink">{site.email}</b><span className="block text-xs">For any question</span></span>
          </a>
          <ul className="grid grid-cols-3 gap-3 sm:grid-cols-6">
            {assurances.map(([label, I]) => (
              <li key={label} className="text-center text-xs font-medium leading-tight text-ink-soft">
                <I size={22} className="mx-auto mb-1.5 text-red" aria-hidden />{label}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-8 border-t border-line pt-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.8fr_1.5fr]">
          <div>
            <h2 className="mb-4 text-base font-semibold">Quick Links</h2>
            <ul className="space-y-2.5">
              {quick.map(([l, h]) => <li key={h}><Link href={h} className="flex items-center gap-2 text-sm hover:text-red-dark"><ChevronRight size={14} className="text-red" />{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base font-semibold">Our Services</h2>
            <ul className="space-y-2.5">
              {services.map(([l, h, I]) => <li key={h}><Link href={h} className="flex items-center gap-2 text-sm hover:text-red-dark"><I size={14} className="text-red" aria-hidden />{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base font-semibold">Popular Destinations</h2>
            <ul className="grid grid-cols-3 gap-2">
              {popular.map(([name, slug, img]) => (
                <li key={slug}>
                  <Link href={`/destinations/${slug}`} className="zoom relative block h-16 overflow-hidden rounded-lg">
                    <Photo src={img} alt="" sizes="120px" />
                    <span className="absolute inset-0 grid place-items-end justify-center bg-gradient-to-t from-black/70 to-transparent pb-1 text-[11px] font-semibold text-white">{name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base font-semibold">Newsletter</h2>
            <p className="mb-3 text-sm">Get travel ideas and offers straight to your inbox.</p>
            <NewsletterForm />
            <Link href="/contact" className="mt-3 flex items-center gap-3 rounded-xl border border-line bg-white p-3 hover:border-red">
              <Headset size={22} className="shrink-0 text-red" aria-hidden />
              <span className="text-xs"><b className="block text-ink-soft">Need help choosing?</b>Our team is happy to advise.</span>
            </Link>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 border-t border-line py-6 text-center text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="flex gap-3 font-medium text-ink-soft">
            <Link href="/terms" className="hover:text-red-dark">Terms</Link><span aria-hidden>|</span><Link href="/privacy" className="hover:text-red-dark">Privacy Policy</Link><span aria-hidden>|</span><Link href="/legal" className="hover:text-red-dark">Legal</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
