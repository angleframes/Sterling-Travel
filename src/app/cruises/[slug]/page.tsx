import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Anchor, Clock, MapPin } from "lucide-react";
import { cruiseBySlug, cruises } from "@/content/experiences";
import { InclusionsBlock, PriceCard } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { CruiseCard } from "@/components/ui/cards";
import { PageHero, SectionHeading } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => cruises.map((c) => ({ slug: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = cruiseBySlug((await params).slug);
  if (!c) return {};
  return { title: c.name, description: c.summary, openGraph: { images: [c.image] } };
}

export default async function CruisePage({ params }: Props) {
  const c = cruiseBySlug((await params).slug);
  if (!c) notFound();
  return (
    <>
      <PageHero eyebrow={c.region} title={c.name} text={c.summary} image={c.image} crumbs={[{ label: "Cruises", href: "/cruises" }, { label: c.name }]}>
        <ul className="flex flex-wrap gap-2.5 text-sm font-medium text-ink-soft">
          <li className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm"><Clock size={15} className="text-red" aria-hidden />{c.nights} Nights</li>
          <li className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm"><Anchor size={15} className="text-red" aria-hidden />Departs {c.departs}</li>
        </ul>
      </PageHero>
      <section className="section !pt-6">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0 space-y-10">
            <div>
              <h2 className="h2 mb-5 !text-[28px] md:!text-[32px]">Ports of <span className="accent">Call</span></h2>
              <ol className="flex flex-wrap items-center gap-2.5">{c.ports.map((p) => <li key={p} className="flex items-center gap-1.5 rounded-full border border-line px-4 py-2 font-medium text-ink-soft"><MapPin size={15} className="text-red" aria-hidden />{p}</li>)}</ol>
              <p className="mt-3 text-sm text-muted">Sample route. Ports vary by ship and sailing date.</p>
            </div>
            <InclusionsBlock included={c.included} excluded={["Flights to the port unless quoted", "Port fees and gratuities unless quoted", "Shore excursions", "Visas"]} />
            <EnquiryForm about={c.name} title="Ask About This Cruise" showTripFields messagePlaceholder="Preferred month, cabin type and number of guests" />
          </div>
          <div className="lg:sticky lg:top-40"><PriceCard about={c.name} price={c.price} note="cabin category varies" /></div>
        </div>
      </section>
      <section className="bg-paper py-14"><div className="wrap"><SectionHeading title="More" accent="Cruises" /><div className="grid gap-5 md:grid-cols-3">{cruises.filter((x) => x.slug !== c.slug).slice(0, 3).map((x) => <CruiseCard key={x.slug} c={x} />)}</div></div></section>
    </>
  );
}
