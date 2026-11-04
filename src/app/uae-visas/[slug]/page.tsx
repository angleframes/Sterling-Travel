import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Info } from "lucide-react";
import { media } from "@/content/media";
import { uaeVisaBySlug, uaeVisas, visaProcess } from "@/content/visas";
import { FaqBlock, PriceCard, Steps } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { NamedIcon } from "@/components/ui/icons";
import { PageHero, SectionHeading } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => uaeVisas.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = uaeVisaBySlug((await params).slug);
  if (!v) return {};
  return { title: `UAE ${v.name}`, description: v.summary };
}

export default async function UaeVisaPage({ params }: Props) {
  const v = uaeVisaBySlug((await params).slug);
  if (!v) notFound();
  const others = uaeVisas.filter((x) => x.slug !== v.slug);
  return (
    <>
      <PageHero eyebrow="UAE Visa Services" title={`UAE ${v.name}`} text={v.summary} image={media.passport} crumbs={[{ label: "UAE Visa", href: "/uae-visas" }, { label: v.name }]} />
      <section className="section !pt-6">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0 space-y-10">
            <div>
              <h2 className="h2 mb-4 !text-[28px] md:!text-[32px]">Best <span className="accent">For</span></h2>
              <ul className="flex flex-wrap gap-2.5">{v.bestFor.map((b) => <li key={b} className="flex items-center gap-2 rounded-full bg-red-tint px-4 py-2 text-sm font-medium text-ink-soft"><Check size={14} className="text-red" aria-hidden />{b}</li>)}</ul>
            </div>
            <div>
              <h2 className="h2 mb-4 !text-[28px] md:!text-[32px]">What to <span className="accent">Know</span></h2>
              <div className="grid gap-4 sm:grid-cols-2">{v.points.map((p) => <div key={p.title} className="card p-5"><h3 className="text-lg">{p.title}</h3><p className="mt-1.5 text-[15px] leading-relaxed">{p.text}</p></div>)}</div>
              <p className="mt-4 flex gap-2 rounded-xl bg-yellow-tint p-4 text-sm text-ink-soft"><Info size={18} className="mt-0.5 shrink-0" aria-hidden />UAE visa rules can change. We confirm current options, fees and timings when you enquire. Approval rests with the UAE authorities.</p>
            </div>
          </div>
          <div className="lg:sticky lg:top-40"><PriceCard about={`UAE ${v.name}`} /></div>
        </div>
      </section>
      <section className="bg-paper py-14 lg:py-20"><div className="wrap"><SectionHeading center title="How It" accent="Works" /><Steps steps={visaProcess} /></div></section>
      <section className="section"><div className="wrap max-w-[860px]! space-y-14">
        <FaqBlock items={v.faqs} />
        <EnquiryForm about={`UAE ${v.name}`} title="Ask Our Visa Team" messagePlaceholder="Nationality, current location, travel date and intended stay" />
      </div></section>
      <section className="bg-paper py-14"><div className="wrap">
        <SectionHeading title="Other UAE" accent="Visa Options" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((o) => <Link key={o.slug} href={`/uae-visas/${o.slug}`} className="card lift group flex items-center gap-3 p-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-tint text-red"><NamedIcon name={o.icon} /></span><span className="flex-1 font-display font-medium text-ink-soft group-hover:text-red-dark">{o.name}</span><ArrowRight size={16} className="text-red" aria-hidden /></Link>)}
        </div>
      </div></section>
    </>
  );
}
