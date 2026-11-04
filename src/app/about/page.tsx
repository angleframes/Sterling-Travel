import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, Globe2, HandHeart, Map, MessageCircle, Moon, Route, Ship, Stamp } from "lucide-react";
import { media } from "@/content/media";
import { site } from "@/config/site";
import { CtaBand } from "@/components/detail/blocks";
import { PageHero, Photo, Reveal, SectionHeading } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "About Us", description: `Learn about ${site.name} and how we help travellers in the UAE plan trips, visas and experiences.` };

const values = [
  { t: "Built Around You", d: "Every plan starts with your dates, budget and travel style.", I: Route },
  { t: "Plain Talking", d: "Clear written quotes, with inclusions and exclusions spelled out.", I: MessageCircle },
  { t: "One Point of Contact", d: "Holidays, visas and activities handled by one team.", I: HandHeart },
];
const services = [
  { t: "Holiday Packages", h: "/tours", I: Map }, { t: "Global Visas", h: "/global-visas", I: Globe2 }, { t: "UAE Visas", h: "/uae-visas", I: Stamp },
  { t: "UAE Activities", h: "/activities", I: Compass }, { t: "Cruises", h: "/cruises", I: Ship }, { t: "Umrah", h: "/umrah", I: Moon },
];

export default function AboutPage() {
  return (
    <>
      <PageHero eyebrow="About Sterling" title="Crafting Journeys" accent="That Fit You" text="Sterling Travels helps travellers in the UAE plan holidays, visas and experiences with less stress and more confidence." image={media.laptop} crumbs={[{ label: "About Us" }]}>
        <Link href="/contact" className="btn btn-primary">Talk to Our Team <ArrowRight size={16} aria-hidden /></Link>
      </PageHero>
      <section className="section !pt-8">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <Reveal><div className="relative aspect-[4/3] overflow-hidden rounded-[24px] shadow-lift"><Photo src={media.cameraPassport} alt="A camera and passport ready for a trip" sizes="(max-width: 1024px) 100vw, 600px" /></div></Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-2">Our Story</p>
            <h2 className="h2">Where Passion <span className="accent">Meets Planning</span></h2>
            {/* Replace this with your real company story. */}
            <p className="mt-4 text-[17px] leading-relaxed">Great trips start long before the airport. We take on the details that eat up your time, comparing routes and hotels, explaining visa steps and answering questions, so that you can look forward to the journey itself.</p>
            <p className="mt-3 leading-relaxed">Whether it's a long weekend in the Caucasus, a family holiday in Asia or an Umrah journey, we aim to give you honest advice and a plan that fits.</p>
          </Reveal>
        </div>
      </section>
      <section className="bg-paper py-14 lg:py-20">
        <div className="wrap">
          <SectionHeading center title="The Sterling" accent="Difference" />
          <div className="grid gap-5 md:grid-cols-3">{values.map(({ t, d, I }, i) => <Reveal key={t} delay={i * 70} className="h-full"><div className="card h-full p-6"><span className="grid size-12 place-items-center rounded-xl bg-red text-white"><I size={22} aria-hidden /></span><h3 className="mt-4 text-xl">{t}</h3><p className="mt-2 text-[15px] leading-relaxed">{d}</p></div></Reveal>)}</div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading center title="Services for" accent="Every Traveller" />
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
            {services.map(({ t, h, I }) => <li key={h}><Link href={h} className="card lift group flex h-full flex-col items-center gap-3 p-5 text-center font-display font-medium text-ink-soft hover:text-red-dark"><span className="grid size-12 place-items-center rounded-full bg-red-tint text-red transition group-hover:bg-red group-hover:text-white"><I size={22} aria-hidden /></span>{t}</Link></li>)}
          </ul>
        </div>
      </section>
      <CtaBand title="Let's Plan" accent="Your Next Trip" text="Tell us where you'd like to go and we'll take it from there." />
    </>
  );
}
