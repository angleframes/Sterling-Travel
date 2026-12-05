import Link from "next/link";
import { ArrowRight, BadgeCheck, Clock, FileCheck2, Headset, Mail, MapPin, MessageCircle, Phone, Quote, ShieldCheck, Stamp, Users } from "lucide-react";
import { enquiryHref, mailHref, site, telHref, whatsappHref } from "@/config/site";
import { testimonials } from "@/content/experiences";
import { destinationBySlug } from "@/content/destinations";
import { domesticFeatured, tourTypes } from "@/content/holidays";
import { media } from "@/content/media";
import { groupPackages } from "@/content/packages";
import { popularVisas, visaProcess, visas } from "@/content/visas";
import { HomeHero } from "@/components/home/HomeHero";
import { PackageCard, VisaCard } from "@/components/ui/cards";
import { Accordion, Carousel, Photo, Reveal, SampleNote } from "@/components/ui/primitives";
import { EnquiryForm } from "@/components/forms/EnquiryForm";

const trending = ["switzerland", "japan", "bali", "turkey", "georgia", "maldives", "vietnam", "thailand"];

const homeFaqs = [
  { q: "Where is Sterling Travel & Tourism based?", a: "We're a Kerala-based team. Most of our planning happens over WhatsApp, phone and email, so you can book from anywhere in India." },
  { q: "Can you change a package to suit us?", a: "Yes. Every package is a starting point. Tell us your dates, budget and pace and we'll adjust the hotels, route and activities." },
  { q: "Do you help with visas for holidays you book with us?", a: "Yes. We can add visa assistance to any international holiday, or help with a visa on its own." },
  { q: "How do I pay?", a: "Your written quote shows the price, deposit and balance date. We confirm everything before you pay anything." },
  { q: "Can you guarantee a visa?", a: "No one honestly can. Only the embassy or immigration authority decides. We make sure your application is complete and well prepared." },
];

function Heading({ eyebrow, title, accent, center, text }: { eyebrow: string; title: string; accent?: string; center?: boolean; text?: string }) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      <p className={`eyebrow mb-2 ${center ? "eyebrow-center justify-center" : ""}`}>{eyebrow}</p>
      <h2 className="h2">{title} {accent && <span className="text-red">{accent}</span>}</h2>
      {text && <p className="mt-3 leading-relaxed">{text}</p>}
    </div>
  );
}

export default function HomePage() {
  const trendingDest = trending.map(destinationBySlug).filter((d) => d !== undefined);
  const shownReviews = testimonials.filter((t) => site.showSampleNotices || !t.sample);

  return (
    <>
      <HomeHero />

      {/* Trust strip: only claims that are true for any honest agency */}
      <section className="border-y border-[#f0e6da] bg-white">
        <ul className="wrap grid gap-5 py-6 sm:grid-cols-3">
          {([[BadgeCheck, "Written quotes", "Every price confirmed before you pay"], [Stamp, `${visas.length} visa countries`, "Checklists made for Indian passports"], [Headset, "Real people", "Call or WhatsApp, Monday to Saturday"]] as const).map(([I, t, s]) => (
            <li key={t} className="flex items-center justify-center gap-3 sm:justify-start lg:justify-center">
              <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-cream text-red"><I size={21} aria-hidden /></span>
              <span><b className="block font-display text-[15px] text-ink">{t}</b><span className="text-[13px]">{s}</span></span>
            </li>
          ))}
        </ul>
      </section>

      {/* 1. Holidays */}
      <section id="holidays" className="section">
        <div className="wrap">
          <Reveal>
            <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <Heading eyebrow="Holidays abroad" title="Trips travellers" accent="keep asking about" />
              <Link href="/holidays" className="btn btn-outline shrink-0">All holidays <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
          <Carousel label="trending holidays" itemClass="w-[70%] sm:w-[40%] md:w-[30%] lg:w-[calc(25%-15px)]">
            {trendingDest.map((d) => (
              <article key={d.slug} className="zoom group relative h-[400px] overflow-hidden rounded-[22px] shadow-card">
                <Photo src={d.image} alt={d.name} sizes="(max-width: 640px) 70vw, 300px" />
                <div className="glass-photo absolute inset-x-0 bottom-0 p-4 pt-24">
                  <p className="flex items-center gap-1 text-xs text-white/85"><MapPin size={12} aria-hidden />{d.region}</p>
                  <h3 className="mt-0.5 text-[21px] !text-white">{d.name}</h3>
                  <p className="mt-1 line-clamp-2 text-[13px] text-white/85">{d.tagline}</p>
                  <div className="mt-3 grid grid-cols-[1fr_auto] gap-2">
                    <Link href={enquiryHref(`${d.name} holiday`)} className="flex min-h-10 items-center justify-center gap-1.5 rounded-xl border border-white/50 bg-white/15 text-[13px] font-semibold text-white shadow-[inset_0_1px_0_rgb(255_255_255/0.45)] backdrop-blur-md transition hover:bg-white/90 hover:text-ink"><Phone size={13} aria-hidden />Get a callback</Link>
                    <Link href={`/destinations/${d.slug}`} aria-label={`Read the ${d.name} guide`} className="glass-pill grid size-10 place-items-center rounded-xl text-ink transition hover:[background:var(--color-yellow)]"><ArrowRight size={16} aria-hidden /></Link>
                  </div>
                </div>
              </article>
            ))}
          </Carousel>

          {/* India bento */}
          <Reveal>
            <div className="mt-14 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <Heading eyebrow="Holidays in India" title="Start close to home," accent="go somewhere new" />
              <Link href="/holidays#domestic" className="btn btn-outline shrink-0">India holidays <ArrowRight size={16} aria-hidden /></Link>
            </div>
          </Reveal>
          <div className="mt-8 grid auto-rows-[180px] grid-cols-2 gap-3 md:auto-rows-[200px] md:grid-cols-4 md:gap-4">
            {domesticFeatured.map((d, i) => (
              <Reveal key={d.name} delay={i * 60} className={`${i === 0 ? "col-span-2 row-span-2" : i === 3 ? "md:col-span-2" : i === 5 ? "col-span-2 md:col-span-1" : ""}`}>
                <Link href={d.href} className="zoom group relative block size-full overflow-hidden rounded-[20px]">
                  <Photo src={d.image} alt={d.name} sizes="(max-width: 768px) 50vw, 25vw" />
                  <div className="glass-photo absolute inset-x-0 bottom-0 p-4 pt-14">
                    <h3 className={`!text-white ${i === 0 ? "text-[30px] md:text-[38px]" : "text-[19px]"}`}>{d.name}</h3>
                    <p className="text-[12.5px] text-white/85">{d.text}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
            <Reveal className="col-span-2">
              <Link href="/holidays#domestic" className="group flex size-full flex-col justify-between rounded-[20px] bg-red p-5 text-white transition hover:bg-red-dark">
                <span className="script text-3xl leading-none text-yellow md:text-4xl">and plenty more…</span>
                <span className="flex items-end justify-between gap-3">
                  <span className="max-w-xs text-[14px] text-white/85">Goa, Sikkim, Varanasi, Lakshadweep and more across India.</span>
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-red transition group-hover:translate-x-1"><ArrowRight size={18} aria-hidden /></span>
                </span>
              </Link>
            </Reveal>
          </div>

          <div className="mt-10">
            <p className="eyebrow mb-3">Pick a travel style</p>
            <ul className="flex flex-wrap gap-2">
              {tourTypes.map((t) => <li key={t.name}><Link href={t.href} className="block rounded-full border border-[#efe3d4] bg-white px-4 py-2 text-[13.5px] font-medium text-ink-soft transition hover:border-red hover:bg-red hover:text-white">{t.name}</Link></li>)}
            </ul>
          </div>
        </div>
      </section>

      {/* 2. Visa */}
      <section id="visa" className="on-dark relative overflow-hidden bg-night py-16 text-white lg:py-24">
        <div aria-hidden className="pointer-events-none absolute inset-0 opacity-[0.12] [background-image:radial-gradient(#fff_1px,transparent_1.5px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_at_30%_40%,#000,transparent_70%)]" />
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-red/30 blur-3xl" />
        <div className="wrap relative grid gap-10 lg:grid-cols-[380px_minmax(0,1fr)] lg:items-center">
          <Reveal>
            <p className="eyebrow mb-3 !text-yellow">Visa assistance</p>
            <h2 className="h2 !text-white">Visas for <span className="text-yellow">{visas.length} countries</span>, minus the guesswork</h2>
            <p className="mt-4 text-white/75">Tell us where you're going. We send a checklist made for your passport and purpose, then review every page before it's submitted.</p>
            <ol className="mt-6 space-y-3">
              {visaProcess.map((s, i) => (
                <li key={s.title} className="flex gap-3">
                  <span className="grid size-8 shrink-0 place-items-center rounded-full bg-yellow font-display text-sm font-bold text-black">{i + 1}</span>
                  <span><b className="block font-display text-[15px] text-white">{s.title}</b><span className="text-[13px] text-white/65">{s.text}</span></span>
                </li>
              ))}
            </ol>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/visa" className="btn btn-yellow">Find your visa <ArrowRight size={16} aria-hidden /></Link>
              <a href={whatsappHref("Hello Sterling, I need help with a visa.")} target="_blank" rel="noreferrer" className="btn border-white/30 text-white hover:bg-white/10"><MessageCircle size={16} aria-hidden />WhatsApp us</a>
            </div>
          </Reveal>
          <div className="min-w-0">
            <Carousel label="popular visas" itemClass="w-[60%] sm:w-[36%] lg:w-[calc(33.333%-14px)]">
              {popularVisas.map((v) => <VisaCard key={v.slug} v={v} />)}
            </Carousel>
          </div>
        </div>
      </section>

      {/* 3. Group tours */}
      <section id="group-tours" className="relative pb-14 lg:pb-20">
        <div className="relative h-[380px] overflow-hidden md:h-[420px]">
          <Photo src={media.uttarakhand} alt="" sizes="100vw" />
          <div className="absolute inset-0 bg-gradient-to-r from-[#fffaf4] via-[#fffaf4]/85 to-[#fffaf4]/10" />
          <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#fffaf4] to-transparent" />
          <div className="wrap relative pt-14 md:pt-20">
            <p className="eyebrow mb-2">Sterling group tours</p>
            <h2 className="h2 max-w-xl">Group tours that feel like <span className="script text-[1.25em] text-red">family trips.</span></h2>
            <p className="mt-3 max-w-md">Fixed departures with a tour manager, good hotels and an easy pace, with travellers you'll be happy to share a bus with.</p>
            <Link href="/tours" className="btn btn-primary mt-6">See all departures <ArrowRight size={16} aria-hidden /></Link>
          </div>
        </div>
        <div className="wrap relative -mt-24 md:-mt-28">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {groupPackages.slice(0, 4).map((p, i) => <Reveal key={p.slug} delay={i * 70} className="h-full"><PackageCard p={p} /></Reveal>)}
          </div>
          <SampleNote className="mt-4 justify-center" />
        </div>
      </section>

      {/* 4. About us */}
      <section id="about" className="section bg-white">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="relative mx-auto h-[420px] max-w-[520px]">
              <div className="absolute left-0 top-0 h-[300px] w-[62%] overflow-hidden rounded-[26px] shadow-lift"><Photo src={media.kerala} alt="A Kerala houseboat on the backwaters" sizes="320px" /></div>
              <div className="absolute bottom-0 right-0 h-[280px] w-[58%] overflow-hidden rounded-[26px] border-[6px] border-white shadow-lift"><Photo src={media.passport} alt="A passport ready for travel" sizes="300px" /></div>
              <div className="absolute bottom-10 left-4 rounded-2xl bg-night px-5 py-4 text-white shadow-lift">
                <p className="script text-3xl leading-none text-yellow">From Kerala,</p>
                <p className="text-sm text-white/80">to wherever you're headed</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <p className="eyebrow mb-2">About Sterling</p>
            <h2 className="h2">A small team that <span className="text-red">picks up the phone</span></h2>
            <p className="mt-4 leading-relaxed">Sterling Travel &amp; Tourism plans holidays, visas, flights and hotels for travellers from Kerala and across India. We'd rather send you one well-made plan than ten links, and we stay reachable while you travel.</p>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {([[FileCheck2, "Clear written quotes"], [ShieldCheck, "Honest visa advice"], [Users, "Families and groups welcome"], [Headset, "Support while you travel"]] as const).map(([I, t]) => (
                <li key={t} className="flex items-center gap-3 rounded-2xl border border-[#f0e6da] bg-[#fffaf4] p-3.5 font-display text-[14.5px] font-semibold text-ink-soft"><I size={20} className="text-red" aria-hidden />{t}</li>
              ))}
            </ul>
            <Link href="/about" className="btn btn-dark mt-7">More about us <ArrowRight size={16} aria-hidden /></Link>
          </Reveal>
        </div>
      </section>

      {/* 5. Testimonials */}
      {shownReviews.length > 0 && (
        <section id="testimonials" className="section">
          <div className="wrap">
            <Reveal><Heading center eyebrow="Testimonials" title="What our travellers" accent="say" /></Reveal>
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {shownReviews.slice(0, 3).map((t, i) => (
                <Reveal key={i} delay={i * 80} className="h-full">
                  <figure className={`card flex h-full flex-col p-6 ${i === 1 ? "md:-translate-y-4" : ""}`}>
                    <Quote size={26} className="text-yellow" fill="currentColor" aria-hidden />
                    <blockquote className="mt-3 flex-1 leading-relaxed text-ink-soft">{t.text}</blockquote>
                    <figcaption className="mt-5 flex items-center gap-3 border-t border-line pt-4">
                      <span className="grid size-10 place-items-center rounded-full bg-red-tint font-display font-bold text-red">{t.name.charAt(0)}</span>
                      <span><b className="block font-display text-[14.5px] text-ink">{t.name}</b><span className="text-xs">{t.place} · {t.trip}</span></span>
                    </figcaption>
                    {t.sample && <p className="chip mt-3 self-start bg-yellow-tint !text-[0.68rem] text-ink-soft">Sample, not a real review</p>}
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. Get in touch */}
      <section id="get-in-touch" className="pb-16 lg:pb-24">
        <div className="wrap">
          <div className="grid overflow-hidden rounded-[28px] bg-white shadow-lift lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative overflow-hidden bg-red p-7 text-white md:p-10">
              <div aria-hidden className="absolute -bottom-20 -right-20 size-72 rounded-full bg-yellow/30 blur-2xl" />
              <p className="eyebrow mb-2 !text-white/80">Get in touch</p>
              <h2 className="h2 !text-white">Tell us the trip. <span className="script text-[1.2em] text-yellow">We'll plan the rest.</span></h2>
              <p className="mt-4 text-white/85">Share a rough idea and we'll come back with options, usually within one working day.</p>
              <ul className="relative mt-8 space-y-4">
                <li><a href={telHref} className="flex items-center gap-3 hover:text-yellow"><span className="grid size-11 place-items-center rounded-xl bg-white/15"><Phone size={18} aria-hidden /></span><span><span className="block text-xs text-white/70">Call</span><b>{site.phone.display}</b></span></a></li>
                <li><a href={whatsappHref()} target="_blank" rel="noreferrer" className="flex items-center gap-3 hover:text-yellow"><span className="grid size-11 place-items-center rounded-xl bg-white/15"><MessageCircle size={18} aria-hidden /></span><span><span className="block text-xs text-white/70">WhatsApp</span><b>Chat with us</b></span></a></li>
                <li><a href={mailHref} className="flex items-center gap-3 hover:text-yellow"><span className="grid size-11 place-items-center rounded-xl bg-white/15"><Mail size={18} aria-hidden /></span><span><span className="block text-xs text-white/70">Email</span><b>{site.email}</b></span></a></li>
                <li className="flex items-center gap-3"><span className="grid size-11 place-items-center rounded-xl bg-white/15"><Clock size={18} aria-hidden /></span><span><span className="block text-xs text-white/70">Hours</span><b>{site.office.hours}</b></span></li>
              </ul>
            </div>
            <div className="p-5 md:p-8">
              <EnquiryForm title="Send us your plan" showTripFields messagePlaceholder="Where would you like to go, and roughly when?" />
            </div>
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section id="faq" className="pb-20 lg:pb-28">
        <div className="wrap grid gap-10 lg:grid-cols-[360px_1fr]">
          <Reveal>
            <p className="eyebrow mb-2">FAQ</p>
            <h2 className="h2">Frequently asked <span className="text-red">questions</span></h2>
            <p className="mt-4">Can't find your answer? <Link href="/contact" className="font-semibold text-red underline underline-offset-2">Ask us directly.</Link></p>
          </Reveal>
          <Accordion items={homeFaqs} />
        </div>
      </section>
    </>
  );
}
