import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { mailHref, site, telHref, whatsappHref } from "@/config/site";
import { popularVisas } from "@/content/visas";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Flag } from "@/components/ui/primitives";
import { NewsletterForm } from "@/components/forms/NewsletterForm";

const ourServices = [
  ["Flight Booking", "/services/flight-booking"],
  ["Visa", "/visa"],
  ["Activities", "/holidays"],
  ["Holidays", "/holidays"],
  ["Hotel", "/services/hotel-booking"],
  ["Document Attestation", "/services/document-attestation"],
  ["Travel Insurance", "/services/travel-insurance"],
] as const;

const company = [
  ["About Us", "/about"],
  ["Contact Us", "/contact"],
  ["Blog", "/blog"],
  ["Privacy Policy", "/privacy"],
  ["Terms & Condition", "/terms"],
] as const;

export function Footer() {
  return (
    <footer className="relative mt-10 bg-night text-white/75">
      {/* A curved top edge, so the footer reads as a separate band */}
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute -top-[39px] left-0 h-10 w-full text-night" aria-hidden><path d="M0 40C360 0 1080 0 1440 40Z" fill="currentColor" /></svg>
      <div className="wrap pt-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <span className="inline-block rounded-2xl bg-white px-4 py-3"><Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} className="h-auto w-[170px]" /></span>
            <h2 className="mt-5 text-lg !text-white">Contact our Travel Agent</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5"><Clock size={15} className="shrink-0 text-yellow" aria-hidden />{site.office.hours}</li>
              <li><a href={telHref} className="flex items-center gap-2.5 font-semibold text-white hover:text-yellow"><Phone size={15} className="shrink-0 text-yellow" aria-hidden />{site.phone.display}</a></li>
              <li><a href={mailHref} className="flex items-center gap-2.5 hover:text-yellow"><Mail size={15} className="shrink-0 text-yellow" aria-hidden />Email: {site.email}</a></li>
              {site.office.address && <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 shrink-0 text-yellow" aria-hidden />{site.office.address}</li>}
            </ul>
            <div className="mt-5 flex gap-2.5">
              <a href={whatsappHref()} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-[#25d366]"><WhatsAppIcon size={18} /></a>
              {site.social.facebook && <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-red"><FacebookIcon /></a>}
              {site.social.instagram && <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid size-10 place-items-center rounded-full bg-white/10 hover:bg-red"><InstagramIcon /></a>}
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-base !text-white">Our Services</h2>
            <ul className="space-y-2.5 text-sm">
              {ourServices.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-yellow">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base !text-white">Company</h2>
            <ul className="space-y-2.5 text-sm">
              {company.map(([l, h]) => <li key={l}><Link href={h} className="hover:text-yellow">{l}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="mb-4 text-base !text-white">Popular Visas</h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm">
              {popularVisas.slice(0, 8).map((v) => (
                <li key={v.slug}><Link href={`/visa/${v.slug}`} className="flex items-center gap-2 hover:text-yellow"><Flag code={v.flag} name="" className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover" />{v.country}</Link></li>
              ))}
            </ul>
            <h2 className="mb-3 mt-7 text-base !text-white">Travel ideas by email</h2>
            <NewsletterForm />
          </div>
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-center text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p className="flex gap-3"><Link href="/terms" className="hover:text-yellow">Terms</Link><span aria-hidden>·</span><Link href="/privacy" className="hover:text-yellow">Privacy</Link><span aria-hidden>·</span><Link href="/legal" className="hover:text-yellow">Legal</Link></p>
        </div>
      </div>
    </footer>
  );
}
