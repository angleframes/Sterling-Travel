import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { serviceBySlug, services } from "@/content/services";
import { Accordion, Breadcrumbs, Photo, Reveal } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/detail/blocks";

export const generateStaticParams = () => services.map((s) => ({ slug: s.slug }));

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  return s ? { title: s.name, description: s.short } : {};
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const others = services.filter((x) => x.slug !== s.slug);
  return (
    <>
      <section className="pb-12 pt-[140px] md:pt-[160px]">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <Breadcrumbs items={[{ label: "Services", href: "/services" }, { label: s.name }]} />
            <span className="mt-6 grid size-14 place-items-center rounded-2xl bg-red text-white shadow-card"><NamedIcon name={s.icon} size={26} /></span>
            <h1 className="mt-4 text-[clamp(2.1rem,4.6vw,3.4rem)] leading-[1.05]">{s.name}</h1>
            <p className="mt-4 text-[17px] leading-relaxed text-ink-soft">{s.intro}</p>
            <Link href={s.cta.href} className="btn btn-primary mt-7">{s.cta.label} <ArrowRight size={16} aria-hidden /></Link>
          </div>
          <div className="relative h-[340px] overflow-hidden rounded-[28px] shadow-lift md:h-[420px]">
            <Photo src={s.image} alt="" priority sizes="(max-width: 1024px) 100vw, 50vw" />
          </div>
        </div>
      </section>

      <section className="bg-white py-14 lg:py-20">
        <div className="wrap">
          <h2 className="h2">What's <span className="text-red">included</span></h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {s.offers.map((o, i) => (
              <Reveal key={o.title} delay={i * 60} className="h-full">
                <div className="h-full rounded-2xl border border-[#f0e6da] bg-[#fffaf4] p-5">
                  <span className="grid size-8 place-items-center rounded-full bg-red text-white"><Check size={15} aria-hidden /></span>
                  <h3 className="mt-3 text-[17px]">{o.title}</h3>
                  <p className="mt-1 text-[14px]">{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-12 lg:grid-cols-2">
          <div>
            <h2 className="h2">How it <span className="text-red">works</span></h2>
            <ol className="mt-7 space-y-5">
              {s.steps.map((st, i) => (
                <li key={st.title} className="flex gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full bg-yellow font-display text-lg font-extrabold text-black">{i + 1}</span>
                  <span><b className="block font-display text-[17px] text-ink">{st.title}</b><span>{st.text}</span></span>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="h2 mb-6">Questions</h2>
            <Accordion items={s.faqs} />
          </div>
        </div>
      </section>

      <section className="bg-cream/70 py-14">
        <div className="wrap">
          <h2 className="mb-6 text-2xl md:text-3xl">Other services</h2>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-5">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/services/${o.slug}`} className="card lift flex h-full flex-col items-start gap-3 p-4"><span className="grid size-10 place-items-center rounded-xl bg-red-tint text-red"><NamedIcon name={o.icon} size={19} /></span><b className="font-display text-[15px] text-ink">{o.name}</b></Link></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand title={`Ready to book ${s.name.toLowerCase()}?`} text="Message us your details and we'll reply within one working day." about={s.name} />
    </>
  );
}
