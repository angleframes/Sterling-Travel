import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, BedDouble, CalendarDays, CheckCircle2, ShieldCheck, Users, Wallet } from "lucide-react";
import { umrahOptions } from "@/content/experiences";
import { media } from "@/content/media";
import { enquiryHref } from "@/config/site";
import { CtaBand, FaqBlock, Steps } from "@/components/detail/blocks";
import { PageHero, Photo, Reveal, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Umrah Packages from the UAE", description: "Compare Umrah by air and by bus from the UAE, plus Umrah visa assistance." };

const plans = [
  { t: "Dates & Departure", d: "Tell us your preferred travel dates and departure emirate.", I: CalendarDays },
  { t: "Travel Preference", d: "Air or coach, based on your time and comfort.", I: CheckCircle2 },
  { t: "Travellers", d: "Share your group size and any mobility needs.", I: Users },
  { t: "Rooms & Budget", d: "Tell us your room sharing and budget range.", I: BedDouble },
];

const confirmSteps = [
  { title: "Availability Check", text: "We check flights or coach seats and hotels for your dates." },
  { title: "Review the Offer", text: "You receive a written quote naming hotels, inclusions and the price." },
  { title: "Confirm the Terms", text: "You review payment and cancellation terms before you agree." },
  { title: "Receive Confirmation", text: "We send your confirmations and travel details." },
];

export default function UmrahPage() {
  return (
    <>
      <PageHero eyebrow="Sterling Travels Umrah Packages" title="Umrah Packages" accent="from the UAE" text="Compare the options available for pilgrims in Dubai and across the UAE, then send us your dates for a clear written quote." image={media.kaaba} crumbs={[{ label: "Umrah" }]}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#options" className="btn btn-dark">View Umrah Options <ArrowRight size={16} aria-hidden /></a>
          <Link href={enquiryHref("Umrah package")} className="btn btn-white">Ask About Availability</Link>
        </div>
      </PageHero>

      <section id="options" className="section scroll-mt-40 !pt-6">
        <div className="wrap">
          <SectionHeading center title="Choose Your" accent="Umrah Option" />
          <div className="grid gap-5 md:grid-cols-3">
            {umrahOptions.map((o, i) => (
              <Reveal key={o.slug} delay={i * 80} className="h-full">
                <Link href={`/umrah/${o.slug}`} className="card lift zoom group flex h-full flex-col overflow-hidden">
                  <div className="relative aspect-[16/10] overflow-hidden"><Photo src={o.image} alt={o.name} sizes="(max-width: 768px) 100vw, 400px" /><span className="chip absolute left-3 top-3 bg-ink text-yellow">{o.mode}</span></div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[22px] transition group-hover:text-red-dark">{o.name}</h3>
                    <p className="mt-2 flex-1 text-[15px] leading-relaxed">{o.short}</p>
                    <span className="mt-4 flex items-center gap-1 font-display font-semibold text-red-dark">View details <ArrowRight size={15} aria-hidden /></span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-paper py-14 lg:py-20">
        <div className="wrap">
          <SectionHeading center title="Tell Us About" accent="Your Umrah Plans" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {plans.map(({ t, d, I }) => <div key={t} className="card p-5"><span className="grid size-12 place-items-center rounded-xl bg-red-tint text-red"><I size={22} aria-hidden /></span><h3 className="mt-3 text-lg">{t}</h3><p className="mt-1.5 text-sm leading-relaxed">{d}</p></div>)}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <SectionHeading center title="How Your Booking" accent="Is Confirmed" />
          <Steps steps={confirmSteps} />
          <p className="mx-auto mt-6 flex max-w-2xl items-start justify-center gap-2 text-center text-sm"><ShieldCheck size={16} className="mt-0.5 shrink-0 text-red" aria-hidden />Nothing is confirmed until you've approved a written quote. <Wallet size={16} className="mt-0.5 shrink-0 text-red" aria-hidden />No payment is taken on this website.</p>
          <div className="mx-auto mt-14 max-w-3xl">
            <FaqBlock title="Practical Questions" items={umrahOptions.flatMap((o) => o.faqs).slice(0, 5)} />
          </div>
        </div>
      </section>
      <CtaBand title="Speak with Our" accent="Umrah Team" text="Share your dates and travel preference, and we'll guide you from there." about="Umrah package" />
    </>
  );
}
