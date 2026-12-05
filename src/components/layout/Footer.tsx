import Image from "next/image";
import Link from "next/link";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { mailHref, site, telHref, whatsappHref } from "@/config/site";
import { popularVisas } from "@/content/visas";
import { destinationBySlug } from "@/content/destinations";
import { media } from "@/content/media";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { SweepButton, sweepColors, TwitterIcon } from "@/components/ui/SweepButton";
import { Flag, Photo } from "@/components/ui/primitives";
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

/** Footer "Popular Tours": destination guides, with Kerala for visitors. */
const popularTours = [
  ...["switzerland", "thailand", "bali", "turkey", "georgia", "maldives", "japan"]
    .map(destinationBySlug)
    .filter((d) => d !== undefined)
    .map((d) => ({ name: d.name, href: `/destinations/${d.slug}`, image: d.image })),
  { name: "Kerala", href: "/holidays#domestic", image: media.kerala },
];

export function Footer() {
  return (
    <footer className="relative mt-10 bg-night text-white/75">
      {/* A curved top edge, so the footer reads as a separate band */}
      <svg viewBox="0 0 1440 40" preserveAspectRatio="none" className="absolute -top-[39px] left-0 h-10 w-full text-night" aria-hidden><path d="M0 40C360 0 1080 0 1440 40Z" fill="currentColor" /></svg>
      <div className="wrap pt-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.9fr_0.8fr_1.2fr_1.2fr]">
          <div>
            <span className="inline-block rounded-2xl bg-white px-4 py-3"><Image src="/brand/sterling-logo.webp" alt={`${site.legalName} logo`} width={2000} height={493} className="h-auto w-[170px]" /></span>
            <h2 className="mt-5 text-lg !text-white">Contact our Travel Agent</h2>
            <ul className="mt-3 space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5"><Clock size={15} className="shrink-0 text-yellow" aria-hidden />{site.office.hours}</li>
              <li><a href={telHref} className="flex items-center gap-2.5 font-semibold text-white hover:text-yellow"><Phone size={15} className="shrink-0 text-yellow" aria-hidden />{site.phone.display}</a></li>
              <li><a href={mailHref} className="flex items-center gap-2.5 hover:text-yellow"><Mail size={15} className="shrink-0 text-yellow" aria-hidden />Email: {site.email}</a></li>
              {site.office.address && <li className="flex items-start gap-2.5"><MapPin size={15} className="mt-0.5 shrink-0 text-yellow" aria-hidden />{site.office.address}</li>}
            </ul>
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
            <h2 className="mb-4 text-base !text-white">Popular Tours</h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm">
              {popularTours.map((t) => (
                <li key={t.name}><Link href={t.href} className="flex items-center gap-2 hover:text-yellow"><span className="relative size-5 shrink-0 overflow-hidden rounded-full"><Photo src={t.image} alt="" sizes="20px" /></span>{t.name}</Link></li>
              ))}
            </ul>
            <Link href="/tours" className="mt-4 inline-block text-[13px] font-semibold text-yellow hover:underline">All tour packages →</Link>
          </div>
          <div>
            <h2 className="mb-4 text-base !text-white">Popular Visas</h2>
            <ul className="grid grid-cols-2 gap-x-3 gap-y-2.5 text-sm">
              {popularVisas.slice(0, 8).map((v) => (
                <li key={v.slug}><Link href={`/visa/${v.slug}`} className="flex items-center gap-2 hover:text-yellow"><Flag code={v.flag} name="" className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover" />{v.country.replace(" Area", "")}</Link></li>
              ))}
            </ul>
            <Link href="/visa" className="mt-4 inline-block text-[13px] font-semibold text-yellow hover:underline">All 102 visa countries →</Link>
            <h2 className="mb-3 mt-7 text-base !text-white">Travel ideas by email</h2>
            <NewsletterForm />
          </div>
        </div>
        {/* Follow us: Uiverse sweep buttons in each network's colour. Networks without a link in site.ts stay hidden. */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-white/10 pt-8 md:flex-row md:justify-between">
          <p className="font-display text-base font-bold text-white">Follow &amp; chat with us</p>
          <div className="flex flex-wrap justify-center gap-3">
            <SweepButton href={whatsappHref()} {...sweepColors.whatsappOnDark} icon={<WhatsAppIcon size={18} />}>WhatsApp</SweepButton>
            {site.social.instagram && <SweepButton href={site.social.instagram} {...sweepColors.instagram} icon={<InstagramIcon size={18} />}>Instagram</SweepButton>}
            {site.social.facebook && <SweepButton href={site.social.facebook} {...sweepColors.facebook} icon={<FacebookIcon size={18} />}>Facebook</SweepButton>}
            {site.social.twitter && <SweepButton href={site.social.twitter} {...sweepColors.twitter} icon={<TwitterIcon />}>Twitter</SweepButton>}
          </div>
        </div>
        <div className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-center text-xs sm:flex-row">
          <p>© {new Date().getFullYear()} {site.legalName}. All rights reserved.</p>
          <p className="flex gap-3"><Link href="/terms" className="hover:text-yellow">Terms</Link><span aria-hidden>·</span><Link href="/privacy" className="hover:text-yellow">Privacy</Link><span aria-hidden>·</span><Link href="/legal" className="hover:text-yellow">Legal</Link></p>
        </div>
      </div>
    </footer>
  );
}
