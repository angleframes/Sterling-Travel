import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check, FileText, Info } from "lucide-react";
import { commonDocuments, visaBySlug, visaFaqs, visaProcess, visas } from "@/content/visas";
import { FaqBlock, PriceCard, Steps } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { VisaCard } from "@/components/ui/cards";
import { Flag, PageHero, SectionHeading } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => visas.map((v) => ({ slug: v.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const v = visaBySlug((await params).slug);
  if (!v) return {};
  return { title: `${v.country} Visa from the UAE`, description: v.summary };
}

export default async function VisaDetailPage({ params }: Props) {
  const v = visaBySlug((await params).slug);
  if (!v) notFound();
  const docs = [...commonDocuments, ...(v.extraDocs ?? [])];
  const related = visas.filter((x) => x.region === v.region && x.slug !== v.slug).slice(0, 4);
  return (
    <>
      <PageHero eyebrow={v.category} title={`${v.country} Visa`} accent="from the UAE" text={v.summary} image={v.image} crumbs={[{ label: "Global Visa", href: "/global-visas" }, { label: v.country }]}>
        <div className="flex items-center gap-3"><Flag code={v.flag} name={v.country} className="size-14 rounded-full border-4 border-white object-cover shadow-card" /><span className="font-display font-medium text-ink-soft">Help with your {v.country} application</span></div>
      </PageHero>
      <section className="section !pt-6">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0 space-y-12">
            <div>
              <h2 className="h2 mb-5 !text-[28px] md:!text-[32px]">Visa <span className="accent">Types</span></h2>
              <ul className="grid gap-3 sm:grid-cols-2">{v.types.map((t) => <li key={t} className="flex items-center gap-2.5 rounded-xl border border-line p-4 font-medium text-ink-soft"><span className="grid size-6 shrink-0 place-items-center rounded-full bg-red text-white"><Check size={13} aria-hidden /></span>{t}</li>)}</ul>
            </div>
            <div>
              <h2 className="h2 mb-5 !text-[28px] md:!text-[32px]">Documents You'll <span className="accent">Usually Need</span></h2>
              <ul className="space-y-2.5">{docs.map((d) => <li key={d} className="flex gap-2.5 text-[15px]"><FileText size={18} className="mt-0.5 shrink-0 text-red" aria-hidden />{d}</li>)}</ul>
              <p className="mt-4 flex gap-2 rounded-xl bg-yellow-tint p-4 text-sm text-ink-soft"><Info size={18} className="mt-0.5 shrink-0" aria-hidden />Requirements vary by nationality and change from time to time. We confirm your list before you apply. Visa decisions are made only by the relevant authority.</p>
            </div>
          </div>
          <div className="lg:sticky lg:top-40"><PriceCard about={`${v.country} visa`} /></div>
        </div>
      </section>
      <section className="bg-paper py-14 lg:py-20">
        <div className="wrap"><SectionHeading center title="How the Process" accent="Works" /><Steps steps={visaProcess} /></div>
      </section>
      <section className="section">
        <div className="wrap max-w-[860px]! space-y-14">
          <FaqBlock items={visaFaqs} />
          <EnquiryForm about={`${v.country} visa`} title={`Ask About Your ${v.country} Visa`} intro="Send us your nationality, residence and travel dates, and we'll advise your next step." messagePlaceholder="Nationality, UAE residence status, travel dates and purpose of travel" />
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-paper py-14">
          <div className="wrap"><SectionHeading title="More Visas in" accent={v.region} /><div className="grid grid-cols-2 gap-4 md:grid-cols-4">{related.map((x) => <VisaCard key={x.slug} v={x} />)}</div></div>
        </section>
      )}
    </>
  );
}
