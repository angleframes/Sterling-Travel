import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ClipboardList, FileCheck2, Scale, UsersRound } from "lucide-react";
import { media } from "@/content/media";
import { uaeVisas, visaFaqs, visaProcess } from "@/content/visas";
import { FaqBlock, Steps } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { NamedIcon } from "@/components/ui/icons";
import { Breadcrumbs, Photo, Reveal, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "UAE Visa Services", description: "Help with UAE visit, transit and multiple-entry visas, status changes and extensions." };

const perks = [
  { t: "Visa Options", s: "For different travel needs", I: ClipboardList },
  { t: "Clear Guidance", s: "Stay, entry and eligibility", I: Scale },
  { t: "Document Support", s: "Checks before you submit", I: FileCheck2 },
  { t: "UAE-Focused Team", s: "Help with your application", I: UsersRound },
];

export default function UaeVisasPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-[150px] md:pt-[180px]">
        <Photo src={media.burjAlArab} alt="" priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/90 to-white/60" />
        <div className="wrap relative grid items-start gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div>
            <Breadcrumbs items={[{ label: "UAE Visa" }]} />
            <p className="eyebrow mb-3 mt-6">Dubai &amp; UAE Visa Assistance</p>
            <h1 className="h1">Apply for Your <span className="accent">UAE Visa</span></h1>
            <div className="mt-4 h-1 w-20 rounded bg-gradient-to-r from-red to-yellow" />
            <p className="mt-5 text-[17px] leading-relaxed text-ink-soft">We help you compare UAE visa options and get your documents in order. Final approval, processing time, validity and entry conditions are decided by the relevant UAE authorities.</p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {perks.map(({ t, s, I }) => <li key={t} className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-tint text-red"><I size={20} aria-hidden /></span><span><b className="block font-display text-[15px] font-medium text-ink-soft">{t}</b><span className="text-xs">{s}</span></span></li>)}
            </ul>
            <a href="#options" className="btn btn-dark mt-7">Explore Visa Options <ArrowRight size={16} aria-hidden /></a>
          </div>
          <EnquiryForm about="UAE visa" title="Start Your Visa Enquiry" intro="Tell us your nationality, where you are staying now, when you plan to travel and how long you want to stay." messagePlaceholder="Nationality, current location, travel date and intended stay" />
        </div>
      </section>

      <section id="options" className="section scroll-mt-40 bg-paper">
        <div className="wrap">
          <SectionHeading center eyebrow="UAE Visa Services" title="Explore Your" accent="Visa Options" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {uaeVisas.map((v, i) => (
              <Reveal key={v.slug} delay={(i % 3) * 70} className="h-full">
                <Link href={`/uae-visas/${v.slug}`} className="card lift group flex h-full flex-col p-6">
                  <span className="grid size-14 place-items-center rounded-2xl bg-red-tint text-red transition group-hover:bg-red group-hover:text-white"><NamedIcon name={v.icon} size={24} /></span>
                  <h2 className="mt-4 text-[22px]">{v.name}</h2>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed">{v.summary}</p>
                  <span className="mt-4 flex items-center gap-1 font-display font-semibold text-red-dark">View details <ArrowRight size={15} aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading center title="Find the Right Option" accent="for Your Trip" />
          <Steps steps={visaProcess} />
          <div className="mx-auto mt-14 max-w-3xl"><FaqBlock items={visaFaqs} /></div>
        </div>
      </section>
    </>
  );
}
