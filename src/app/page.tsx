import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Building2, Check, CircleUserRound, Compass, Globe2, HandHeart, Headset, Map, MapPin, MessageCircleHeart, Moon, Plane, PlaneTakeoff, Plus, Quote, Route, ShieldCheck, Ship, Stamp, Star, Sticker, Ticket, Users,
} from "lucide-react";
import { reasons, site } from "@/config/site";
import { activities, cruises, testimonials, umrahOptions } from "@/content/experiences";
import { destinationBySlug, destinations, featuredDestinationSlugs } from "@/content/destinations";
import { media } from "@/content/media";
import { groupPackages, packages, specialPackages } from "@/content/packages";
import { featuredVisaSlugs, uaeVisas, visaBySlug, visas } from "@/content/visas";
import { Hero } from "@/components/home/Hero";
import { ActivityCard, CruiseCard, DestinationCard, PackageCard, SpecialCard, VisaCard } from "@/components/ui/cards";
import { FlightPath, NamedIcon } from "@/components/ui/icons";
import { Carousel, Photo, Reveal, SampleNote, SectionHeading } from "@/components/ui/primitives";

const stats = [
  { value: destinations.length, label: "Destinations", Icon: Globe2 },
  { value: packages.length, label: "Tour Packages", Icon: Map },
  { value: visas.length, label: "Visa Countries", Icon: Stamp },
  { value: activities.length, label: "UAE Activities", Icon: Ticket },
];

export default function HomePage() {
  const featured = featuredDestinationSlugs.map(destinationBySlug).filter((d) => d !== undefined);
  const flagVisas = featuredVisaSlugs.map(visaBySlug).filter((v) => v !== undefined);
  const shownReviews = testimonials.filter((t) => site.showSampleNotices || !t.sample);

  return (
    <>
      <Hero />

      {/* Stats + service shortcuts, overlapping the hero */}
      <div className="wrap relative z-10 -mt-28 lg:-mt-32">
        <Reveal>
          <div className="grid gap-4 rounded-[26px] border border-white/70 bg-white/70 p-3 shadow-lift backdrop-blur-md lg:grid-cols-[1.6fr_1fr]">
            <ul className="grid grid-cols-2 gap-3 rounded-[20px] bg-white p-4 md:grid-cols-4">
              {stats.map(({ value, label, Icon }) => (
                <li key={label} className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-tint text-red"><Icon size={20} aria-hidden /></span>
                  <span><b className="block font-display text-xl font-semibold leading-tight text-ink">{value}</b><span className="block text-xs leading-tight">{label}</span></span>
                </li>
              ))}
            </ul>
            <ul className="grid grid-cols-3 gap-3 rounded-[20px] bg-ink p-4 text-white">
              {([["Tours", "Worldwide", "/tours", Map], ["Visas", "Guided help", "/global-visas", Stamp], ["Activities", "Across the UAE", "/activities", Compass]] as const).map(([t, s, h, I]) => (
                <li key={t}><Link href={h} className="flex h-full flex-col items-center justify-center gap-0.5 text-center hover:text-yellow"><I size={20} className="text-yellow" aria-hidden /><b className="font-display text-[15px] font-medium">{t}</b><span className="text-[11px] text-white/75">{s}</span></Link></li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      {/* Upcoming group departures, over a faded aeroplane image */}
      <section id="departures" className="relative overflow-hidden pb-14 pt-16 lg:pb-20 lg:pt-20">
        <div className="absolute inset-x-0 top-0 h-[560px]">
          <Photo src={media.plane} alt="" sizes="100vw" className="opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-white/50 via-white/40 to-white" />
        </div>
        <div className="wrap relative">
          <Reveal>
            <SectionHeading
              eyebrow="Featured Group Departures"
              title="Upcoming Group Tours"
              text="Travel with good company on routes we've thought through. Great places, simple logistics and plenty of room to enjoy them."
              action={<Link href="/tours" className="btn btn-white">View All Packages <ArrowRight size={16} aria-hidden /></Link>}
            />
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groupPackages.slice(0, 8).map((p, i) => <Reveal key={p.slug} delay={(i % 4) * 70} className={`h-full ${i >= 4 ? "max-sm:hidden" : ""}`}><PackageCard p={p} /></Reveal>)}
          </div>
          <SampleNote className="mt-4 justify-center" />
          <ul className="mt-8 grid grid-cols-2 gap-4 rounded-2xl border border-line bg-white p-5 shadow-sm md:grid-cols-4">
            {([["Friendly Groups", "Easy-going company", Users], ["Local Guides", "People who know the place", CircleUserRound], ["Real Support", "A team you can reach", Headset], ["Clear Quotes", "No surprises", BadgeCheck]] as const).map(([t, s, I]) => (
              <li key={t} className="flex items-center gap-3"><I size={24} className="shrink-0 text-red" aria-hidden /><span><b className="block font-display text-[15px] font-medium text-ink-soft">{t}</b><span className="block text-xs leading-snug">{s}</span></span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* Company introduction */}
      <section className="pb-12">
        <div className="wrap">
          <Reveal>
            <div className="relative overflow-hidden rounded-[26px] border border-line bg-gradient-to-r from-paper via-white to-yellow-tint p-6 md:p-10">
              <div className="grid items-center gap-8 lg:grid-cols-[auto_1.25fr_1.5fr]">
                <div className="mx-auto grid size-36 place-items-center rounded-full bg-ink text-center text-white shadow-lift">
                  <span><PlaneTakeoff size={30} className="mx-auto text-yellow" aria-hidden /><b className="mt-1 block font-display text-sm font-semibold uppercase tracking-wider">Sterling</b><span className="block text-[11px] text-white/80">Travel &amp; Tourism</span></span>
                </div>
                <div>
                  <p className="eyebrow mb-2">About Sterling Travels</p>
                  <h2 className="text-3xl leading-tight md:text-[34px]">Journeys Planned <span className="accent">Around You</span></h2>
                  <p className="mt-3 text-[15px] leading-relaxed">We help travellers in the UAE get away with less hassle. Tell us where you'd like to go and we'll put together the flights, stays, visas and experiences that fit your dates and budget.</p>
                  <Link href="/about" className="mt-4 inline-flex items-center gap-1 font-display font-semibold text-red-dark hover:underline">Learn more about us <ArrowRight size={16} aria-hidden /></Link>
                </div>
                <ul className="grid grid-cols-2 gap-5 border-line lg:border-l lg:pl-8">
                  {([["One Team", "For every trip", HandHeart], ["Tailored", "To your plans", Route], ["Honest", "Written quotes", ShieldCheck], ["Helpful", "Before you fly", MessageCircleHeart]] as const).map(([t, s, I]) => (
                    <li key={t} className="text-center"><span className="mx-auto grid size-12 place-items-center rounded-full border border-yellow text-red"><I size={20} aria-hidden /></span><b className="mt-2 block font-display text-lg font-medium text-ink">{t}</b><span className="text-[13px]">{s}</span></li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Top destinations */}
      <section className="bg-paper pb-14 pt-14 lg:pb-20">
        <div className="wrap">
          <Reveal>
            <div className="mb-9 flex flex-col items-center gap-4 text-center md:relative">
              <div>
                <p className="eyebrow mb-2">Explore the World</p>
                <h2 className="h2">Top Destinations <span className="accent">from the UAE</span></h2>
              </div>
              <Link href="/destinations" className="btn btn-primary md:absolute md:bottom-0 md:right-0">View All <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
          <Carousel label="destinations" itemClass="w-[72%] sm:w-[40%] md:w-[31%] lg:w-[calc(20%-16px)]">
            {featured.map((d) => <DestinationCard key={d.slug} d={d} tall />)}
          </Carousel>

          <div className="mt-8 grid gap-5 lg:grid-cols-[1.25fr_1fr]">
            <Reveal className="h-full">
              <div className="card flex h-full flex-col p-6 md:p-8">
                <h2 className="flex items-center gap-3 text-2xl md:text-[28px]"><span className="grid size-10 place-items-center rounded-xl bg-yellow-tint text-red"><Star size={20} aria-hidden /></span>Why Book with <span className="accent -ml-1.5">Sterling?</span></h2>
                <ul className="mt-6 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-5">
                  {reasons.map((r) => (
                    <li key={r.title} className="text-center text-[13px] font-medium leading-tight text-ink-soft"><span className="mx-auto mb-2 grid size-12 place-items-center rounded-full border border-line bg-red-tint text-red"><NamedIcon name={r.icon} size={20} /></span>{r.title}</li>
                  ))}
                </ul>
                <Link href="/enquiry" className="mt-auto flex items-center justify-center gap-2 rounded-full bg-red px-5 py-3.5 text-center text-sm font-medium text-white transition hover:bg-red-dark max-lg:mt-6 lg:mt-7"><Check size={18} aria-hidden />Start with a free, no-obligation enquiry</Link>
              </div>
            </Reveal>
            <Reveal delay={100} className="h-full">
              <div className="relative h-full min-h-[320px] overflow-hidden rounded-[20px] bg-ink shadow-card">
                <div className="absolute inset-y-0 right-0 w-[58%]"><Photo src={media.coupleMap} alt="A couple reading a map together on holiday" sizes="340px" /><div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/20 to-transparent" /></div>
                <div className="relative flex h-full max-w-[62%] flex-col justify-center p-6 text-white md:p-8">
                  <h2 className="text-[28px] leading-tight !text-white md:text-[34px]">Plan Your Next<br /><span className="text-yellow">Dream Holiday</span></h2>
                  <p className="mt-3 text-sm leading-relaxed text-white/85">Share what you have in mind and we'll suggest a trip that suits you.</p>
                  <Link href="/enquiry" className="btn btn-white mt-5 self-start">Get in Touch <ArrowRight size={16} className="text-red" aria-hidden /></Link>
                </div>
              </div>
            </Reveal>
          </div>

          <ul className="mt-8 grid grid-cols-2 gap-5 md:grid-cols-4">
            {([["Direct Contact", "Call, WhatsApp or email", Headset], ["Written Quotes", "Before you pay", BadgeCheck], ["Secure Website", "Your details over HTTPS", ShieldCheck], ["Seasonal Offers", "Ask us what's on", Sticker]] as const).map(([t, s, I]) => (
              <li key={t} className="flex items-center gap-3"><span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-red shadow-sm"><I size={19} aria-hidden /></span><span><b className="block font-display text-[15px] font-medium text-ink-soft">{t}</b><span className="block text-xs leading-snug">{s}</span></span></li>
            ))}
          </ul>
        </div>
      </section>

      {/* UAE visa band */}
      <section className="relative overflow-hidden">
        <Photo src={media.burjAlArab} alt="" sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-b from-white via-white/85 to-white/40 lg:bg-gradient-to-r lg:from-white lg:from-20% lg:via-white/60 lg:via-45% lg:to-white/0" />
        <div className="wrap relative grid gap-8 py-14 lg:grid-cols-[360px_1fr] lg:items-center lg:py-20">
          <Reveal>
            <p className="eyebrow mb-2">UAE Visa Services</p>
            <h2 className="h2 !leading-tight">Simple &amp; Guided<br /><span className="accent">UAE Visa Services</span></h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink-soft">Practical help with your visa options for a visit, stopover or extended stay in the UAE.</p>
            <ul className="mt-5 space-y-2.5">
              {uaeVisas.map((v) => <li key={v.slug} className="flex items-center gap-2.5 font-medium text-ink-soft"><span className="grid size-5 place-items-center rounded-full bg-red text-white"><Check size={12} aria-hidden /></span>{v.name}</li>)}
            </ul>
            <Link href="/uae-visas" className="btn btn-primary mt-6">Explore UAE Visas <ArrowRight size={16} aria-hidden /></Link>
          </Reveal>
          <div className="grid gap-5 sm:grid-cols-3 sm:pt-10 lg:pl-6">
            {uaeVisas.slice(0, 3).map((v, i) => (
              <Reveal key={v.slug} delay={i * 90}>
                <Link href={`/uae-visas/${v.slug}`} className="card lift group relative mt-8 flex flex-col items-center px-5 pb-6 pt-14 text-center">
                  <span className="absolute -top-8 grid size-[72px] place-items-center rounded-full border-4 border-white bg-red-tint text-red shadow-card transition group-hover:bg-red group-hover:text-white"><NamedIcon name={v.icon} size={26} /></span>
                  <h3 className="text-[19px]">{v.name}</h3>
                  <p className="mt-2 text-[13px] leading-relaxed">{v.short}</p>
                  <span className="mt-4 grid size-10 place-items-center rounded-full bg-ink text-white transition group-hover:bg-red"><ArrowRight size={16} aria-hidden /></span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <div className="bg-red text-white">
        <div className="wrap flex items-center justify-center gap-5 py-5 text-center md:gap-10">
          <Plane size={26} className="hidden md:block" aria-hidden /><Stamp size={24} className="hidden md:block" aria-hidden />
          <p><b className="block font-display text-lg font-medium">Clear guidance. Well-planned trips.</b><span className="text-sm">Your next holiday starts with <Link href="/enquiry" className="font-semibold text-yellow underline underline-offset-2">a simple enquiry</Link></span></p>
          <Ticket size={24} className="hidden md:block" aria-hidden /><MapPin size={26} className="hidden md:block" aria-hidden />
        </div>
      </div>

      {/* Global visa */}
      <section className="bg-paper py-14 lg:py-20">
        <div className="wrap">
          <Reveal>
            <div className="card grid items-center gap-8 p-6 md:p-10 lg:grid-cols-[260px_minmax(0,1fr)]">
              <div>
                <span className="grid size-16 place-items-center rounded-full bg-red-tint text-red"><Globe2 size={28} aria-hidden /></span>
                <h2 className="mt-4 text-[28px] uppercase leading-tight">Global Visa<br />Assistance</h2>
                <p className="mt-3 text-sm leading-relaxed">Practical support with visa applications for {visas.length} countries and counting.</p>
                <Link href="/global-visas" className="btn btn-primary mt-5">Learn More <ArrowRight size={16} aria-hidden /></Link>
              </div>
              <div className="min-w-0">
                <Carousel label="visa countries" itemClass="w-[62%] sm:w-[36%] lg:w-[23%]">
                  {[
                    ...flagVisas.map((v) => <VisaCard key={v.slug} v={v} />),
                    <Link key="more" href="/global-visas" className="card lift flex h-full min-h-[172px] flex-col items-center justify-center p-5 text-center font-display font-medium text-ink-soft hover:text-red-dark"><Plus size={24} className="mb-2 text-red" aria-hidden />More Countries</Link>,
                  ]}
                </Carousel>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Activities */}
      <section className="section relative bg-white">
        <FlightPath className="pointer-events-none absolute left-[4%] top-10 hidden w-44 text-red/50 lg:block" />
        <div className="wrap">
          <Reveal>
            <div className="mb-8 flex flex-col items-center gap-4 text-center md:relative">
              <div>
                <p className="eyebrow mb-2">Top Rated Experiences</p>
                <h2 className="h2">Unforgettable Activities</h2>
                <p className="mt-2 font-medium">Attractions, tours and big days out across the UAE</p>
              </div>
              <Link href="/activities" className="btn btn-outline md:absolute md:bottom-1 md:right-0">View All Activities <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
          <Carousel label="activities">
            {activities.slice(0, 8).map((a) => <ActivityCard key={a.slug} a={a} />)}
          </Carousel>
          <SampleNote className="mt-3 justify-center" />
        </div>
      </section>

      {/* Cruises */}
      <section className="relative overflow-hidden bg-ink py-14 text-white lg:py-20">
        <div className="absolute inset-0 opacity-30"><Photo src={media.cruiseSunset} alt="" sizes="100vw" /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/70 to-ink/30" />
        <div className="wrap relative">
          <Reveal>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-xl">
                <p className="mb-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-yellow">Cruise Holidays</p>
                <h2 className="h2 !text-white">Set Sail on Your <span className="text-yellow">Next Voyage</span></h2>
                <p className="mt-3 text-white/85">One cabin, many ports. Explore short Gulf sailings and longer voyages further afield.</p>
              </div>
              <Link href="/cruises" className="btn btn-yellow shrink-0">All Cruises <Ship size={16} aria-hidden /></Link>
            </div>
          </Reveal>
          <div className="grid gap-5 md:grid-cols-3">
            {cruises.slice(0, 3).map((c, i) => <Reveal key={c.slug} delay={i * 80} className="h-full"><CruiseCard c={c} /></Reveal>)}
          </div>
        </div>
      </section>

      {/* Umrah band */}
      <section className="pb-6 pt-14 lg:pt-20">
        <div className="wrap">
          <Reveal>
            <div className="grid overflow-hidden rounded-[26px] bg-ink text-white shadow-lift lg:grid-cols-[minmax(0,1.5fr)_minmax(0,2fr)]">
              <div className="relative min-h-[300px] p-7 md:p-10">
                <Photo src={media.kaaba2} alt="" sizes="(max-width: 1024px) 100vw, 520px" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/55 to-black/25 lg:bg-gradient-to-l" />
                <div className="relative flex h-full flex-col justify-end lg:items-end lg:text-right">
                  <p className="mb-2 flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.16em] text-yellow"><Moon size={14} aria-hidden />Umrah Services</p>
                  <h2 className="text-[30px] leading-tight !text-white md:text-[36px]">A Journey of<br />Faith, Carefully<br />Arranged</h2>
                  <Link href="/umrah" className="btn btn-yellow mt-5">Umrah Packages <ArrowRight size={16} aria-hidden /></Link>
                </div>
              </div>
              <ul className="grid gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                {[
                  ...umrahOptions.map((o) => ({ t: o.name.replace("Umrah Package ", "Umrah "), d: o.short, h: `/umrah/${o.slug}`, I: o.slug === "by-air" ? Plane : o.slug === "by-bus" ? Route : Stamp })),
                  { t: "Ziyarah Guidance", d: "Guided visits in Makkah and Madinah.", h: "/umrah", I: Building2 },
                ].map(({ t, d, h, I }) => (
                  <li key={t} className="bg-ink">
                    <Link href={h} className="group flex h-full flex-col items-center justify-center gap-2 p-5 text-center transition hover:bg-red">
                      <span className="grid size-14 place-items-center rounded-2xl border border-white/20 text-yellow transition group-hover:border-white group-hover:text-white"><I size={24} aria-hidden /></span>
                      <b className="font-display text-[15px] font-medium">{t}</b>
                      <span className="text-[13px] leading-snug text-white/75 group-hover:text-white">{d}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Special tours */}
      <section className="section">
        <div className="wrap grid gap-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:items-center">
          <Reveal>
            <p className="eyebrow mb-3">Special Tours</p>
            <h2 className="h2 !leading-tight">Celebrate Together, <span className="accent">Travel Better</span></h2>
            <p className="mt-4 text-[15px] leading-relaxed">Fixed-departure tours timed around holidays, school breaks and long weekends.</p>
            <Link href="/special-tours" className="btn btn-primary mt-5">View All Tours <ArrowRight size={16} aria-hidden /></Link>
          </Reveal>
          <div className="min-w-0">
            <Carousel label="special tours" itemClass="w-[84%] sm:w-[46%] xl:w-[31.5%]">
              {specialPackages.map((p) => <SpecialCard key={p.slug} p={p} />)}
            </Carousel>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      {shownReviews.length > 0 && (
        <section className="bg-paper py-12">
          <div className="wrap">
            <Reveal>
              <div className="grid gap-4 rounded-[26px] bg-white p-5 shadow-card md:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1.2fr_1.2fr]">
                <div className="flex flex-col justify-center">
                  <Quote size={28} className="text-yellow" fill="currentColor" aria-hidden />
                  <h2 className="mt-2 font-display text-lg font-medium uppercase tracking-wide">Travellers Love Us</h2>
                  <p className="mt-2 text-sm">We'd love to hear about your trip with us.</p>
                  <Link href="/contact" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-red-dark hover:underline">Share your story <ArrowRight size={14} aria-hidden /></Link>
                </div>
                {shownReviews.slice(0, 3).map((t, i) => (
                  <figure key={i} className="rounded-2xl border border-line p-5">
                    <Quote size={18} className="text-yellow" fill="currentColor" aria-hidden />
                    <figcaption className="mt-1.5"><b className="block font-display text-[15px] font-medium text-ink-soft">{t.name}</b><span className="text-xs">{t.place}</span></figcaption>
                    <blockquote className="mt-2.5 text-sm leading-relaxed">{t.text}</blockquote>
                    {t.sample && <p className="chip mt-3 bg-yellow-tint !text-[0.68rem] text-ink-soft">Sample, not a real review</p>}
                  </figure>
                ))}
              </div>
            </Reveal>
          </div>
        </section>
      )}
    </>
  );
}
