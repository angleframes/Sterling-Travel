import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { AlertTriangle, ArrowRight, Check, FileText, Globe2, Hourglass, MessageCircle } from "lucide-react";
import { whatsappHref } from "@/config/site";
import { commonDocuments, visaBySlug, visaFaqs, visaHandles, visas, visaTips } from "@/content/visas";
import { Accordion, Breadcrumbs, Flag, Photo, Reveal } from "@/components/ui/primitives";
import { VisaCard } from "@/components/ui/cards";
import { CtaBand } from "@/components/detail/blocks";
import { VisaEnquire } from "@/components/visa/VisaEnquire";

export const generateStaticParams = () => visas.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const v = visaBySlug((await params).slug);
  if (!v) return {};
  return { title: v.noVisa ? `${v.country} Entry Rules for Indians` : `${v.country} Visa for Indians`, description: v.summary };
}

export default async function VisaDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const v = visaBySlug((await params).slug);
  if (!v) notFound();
  const label = v.noVisa ? "Entry rules" : v.category;
  const about = v.noVisa ? `${v.country} trip` : `${v.country} visa`;
  const related = visas.filter((x) => x.slug !== v.slug && x.region === v.region).slice(0, 4);
  const docs = v.noVisa ? v.types : [...commonDocuments, ...(v.extraDocs ?? [])];

  const facts = [
    { t: v.noVisa ? "Visa needed?" : "Visa type", d: v.noVisa ? "No, for Indian citizens" : label, I: Globe2 },
    { t: "Purposes covered", d: v.noVisa ? "Tourism and family visits" : v.types.slice(0, 2).join(", "), I: FileText },
    { t: "Timing", d: "Varies by season. We confirm current timelines when you enquire.", I: Hourglass },
  ];

  return (
    <>
      {/* Dark title hero with the flag as the centrepiece */}
      <section className="relative overflow-hidden bg-night pb-16 pt-[140px] text-white md:pb-20 md:pt-[160px]">
        <div className="absolute inset-0 opacity-25"><Photo src={v.image} alt="" priority sizes="100vw" /></div>
        <div className="absolute inset-0 bg-gradient-to-r from-night via-night/90 to-night/40" />
        <div className="wrap relative grid items-center gap-10 md:grid-cols-[1fr_auto]">
          <div>
            <div className="[&_a]:!text-white/75 [&_span]:!text-yellow [&_svg]:!text-white/50"><Breadcrumbs items={[{ label: "Visa", href: "/visa" }, { label: v.country }]} /></div>
            <h1 className="mt-6 font-display text-[clamp(2.6rem,7vw,5.2rem)] font-extrabold uppercase leading-[0.95] tracking-tight !text-white">{v.country}</h1>
            <p className="mt-2 font-display text-[clamp(1.1rem,2.4vw,1.6rem)] font-bold uppercase tracking-[0.2em] text-yellow">{label}</p>
            <p className="mt-5 max-w-xl text-white/80">{v.summary}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <VisaEnquire about={about} label={v.noVisa ? `Plan my ${v.country} trip` : undefined} />
              <a href={whatsappHref(`Hello Sterling, I need help with a ${about}.`)} target="_blank" rel="noreferrer" className="btn border-white/30 text-white hover:bg-white/10"><MessageCircle size={16} aria-hidden />WhatsApp</a>
            </div>
          </div>
          <div className="relative mx-auto hidden md:block">
            <div className="absolute -inset-6 rounded-[36px] bg-yellow/20 blur-2xl" />
            <Flag code={v.flag} name={v.country} className="relative h-[190px] w-[254px] rotate-3 rounded-2xl border-[6px] border-white object-cover shadow-lift lg:h-[225px] lg:w-[300px]" />
          </div>
        </div>
      </section>

      {/* Ribbon */}
      <div className="border-b border-[#f0e6da] bg-white">
        <p className="wrap py-4 text-center text-[14.5px]">
          At Sterling we keep it simple: a clear checklist, a second pair of eyes on every form, and updates until your <b className="text-ink">{v.country}</b> {v.noVisa ? "trip is ready" : "visa is decided"}.
        </p>
      </div>

      {v.advisory && (
        <div className="wrap mt-6">
          <p className="flex items-start gap-3 rounded-2xl border border-yellow bg-yellow-tint p-4 text-[14px] text-ink-soft">
            <AlertTriangle size={18} className="mt-0.5 shrink-0 text-red" aria-hidden />
            Before you plan, check the latest travel advisory from India's Ministry of External Affairs for {v.country}. We'll only help where travel is advisable.
          </p>
        </div>
      )}

      {/* Why visit + fact tiles */}
      <section className="section bg-[#faf7f3]">
        <div className="wrap">
          <Reveal>
            <div className="grid gap-6 md:grid-cols-[260px_1fr] md:items-center">
              <h2 className="text-3xl md:text-4xl">Why visit?</h2>
              <p className="text-[17px] leading-relaxed text-ink-soft">{v.why}</p>
            </div>
          </Reveal>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {facts.map(({ t, d, I }, i) => (
              <Reveal key={t} delay={i * 80} className="h-full">
                <div className="group relative h-full overflow-hidden rounded-[20px] bg-night p-6 text-white">
                  <div className="absolute inset-0 opacity-30 transition duration-500 group-hover:scale-105 group-hover:opacity-40"><Photo src={v.image} alt="" sizes="400px" /></div>
                  <div className="relative">
                    <I size={26} className="text-yellow" aria-hidden />
                    <h3 className="mt-6 text-lg !text-white">{t}</h3>
                    <p className="mt-1 text-sm text-white/80">{d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we handle */}
      <section className="section">
        <div className="wrap grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative mx-auto max-w-md text-center">
              <p className="script -rotate-3 text-4xl text-muted">We've got this.</p>
              <div className="relative mx-auto mt-6 grid size-64 place-items-center rounded-full bg-cream md:size-80">
                <Flag code={v.flag} name="" className="h-28 w-40 -rotate-6 rounded-xl border-4 border-white object-cover shadow-lift md:h-36 md:w-52" />
                <span className="absolute bottom-6 right-4 grid size-20 place-items-center rounded-full border-4 border-white bg-red text-center font-display text-[11px] font-bold uppercase leading-tight text-white shadow-lift">Sterling<br />checked</span>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100}>
            <h2 className="h2">What we handle</h2>
            <p className="mt-1 font-display text-lg text-muted">So the paperwork never becomes the hard part of the trip.</p>
            <ol className="mt-7 space-y-5">
              {(v.noVisa ? visaHandles.filter((_, i) => i === 2 || i === 4) : visaHandles).map((h, i) => (
                <li key={h.title} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[#eef1fb] font-display text-sm font-bold text-ink-soft">0{i + 1}</span>
                  <span><b className="block font-display text-[16px] text-ink">{h.title}</b><span className="text-[14px]">{h.text}</span></span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* Documents */}
      <section className="bg-white py-14 lg:py-20">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <Reveal>
            <p className="eyebrow mb-2">{v.noVisa ? "What to carry" : "Your checklist"}</p>
            <h2 className="h2">{v.noVisa ? "Documents to carry" : "Documents you'll usually need"}</h2>
            <p className="mt-3">{v.noVisa ? "Carry one of these as proof of identity." : "A typical list. We send the exact checklist for your case when you enquire."}</p>
            {!v.noVisa && (
              <>
                <h3 className="mt-7 text-lg">Visa types we help with</h3>
                <ul className="mt-3 flex flex-wrap gap-2">{v.types.map((t) => <li key={t} className="rounded-full bg-cream px-3.5 py-1.5 text-[13.5px] font-medium text-ink-soft">{t}</li>)}</ul>
              </>
            )}
          </Reveal>
          <ul className="grid gap-3">
            {docs.map((d) => <li key={d} className="flex items-start gap-3 rounded-2xl border border-[#f0e6da] bg-[#fffaf4] p-4"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-red text-white"><Check size={13} aria-hidden /></span><span className="text-[14.5px] text-ink-soft">{d}</span></li>)}
          </ul>
        </div>
      </section>

      {/* Pro tips */}
      <section className="section">
        <div className="wrap">
          <div className="text-center">
            <p className="text-muted">Visiting {v.country}</p>
            <h2 className="h2">Pro tips</h2>
          </div>
          <ol className="relative mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <span aria-hidden className="absolute left-[12%] right-[12%] top-6 hidden h-px bg-line lg:block" />
            {visaTips.map((t, i) => (
              <li key={t.title} className="relative text-center">
                <span className="relative mx-auto grid size-12 place-items-center rounded-full bg-[#faf7f3] font-display text-2xl font-extrabold text-ink">0{i + 1}</span>
                <h3 className="mt-4 text-lg">{t.title}</h3>
                <p className="mx-auto mt-1 max-w-[220px] text-sm">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="pb-14">
        <div className="wrap grid gap-10 lg:grid-cols-[340px_1fr]">
          <h2 className="h2">Common <span className="text-red">questions</span></h2>
          <Accordion items={visaFaqs} />
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-cream/70 py-14">
          <div className="wrap">
            <div className="mb-6 flex items-end justify-between gap-4">
              <h2 className="text-2xl md:text-3xl">More in {v.region}</h2>
              <Link href="/visa#countries" className="flex items-center gap-1 text-sm font-semibold text-red hover:underline">All countries <ArrowRight size={14} aria-hidden /></Link>
            </div>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">{related.map((r) => <VisaCard key={r.slug} v={r} />)}</div>
          </div>
        </section>
      )}

      <CtaBand title={`Explore, experience and enjoy ${v.country}.`} accent="We'll handle the forms." text="Send us your dates and we'll reply with your checklist and our written fee." about={about} />
    </>
  );
}
