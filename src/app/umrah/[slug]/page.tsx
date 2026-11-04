import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { enquiryHref } from "@/config/site";
import { umrahBySlug, umrahOptions } from "@/content/experiences";
import { money } from "@/lib/format";
import { CtaBand, FaqBlock, InclusionsBlock, ItineraryList, PriceCard } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PageHero, SampleNote, SubNav } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => umrahOptions.map((o) => ({ slug: o.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const o = umrahBySlug((await params).slug);
  if (!o) return {};
  return { title: `${o.name} from the UAE`, description: o.summary };
}

export default async function UmrahDetailPage({ params }: Props) {
  const o = umrahBySlug((await params).slug);
  if (!o) notFound();
  const lowest = o.rates ? Math.min(...o.rates.map((r) => r.quad)) : undefined;
  const nav = [
    ...(o.rates ? [{ label: "Prices & Hotels", href: "#rates" }] : []),
    { label: "What's Included", href: "#included" },
    ...(o.itinerary ? [{ label: "Itinerary", href: "#itinerary" }] : []),
    { label: "FAQs", href: "#faqs" },
    { label: "Enquire", href: "#enquire" },
  ];
  return (
    <>
      <PageHero eyebrow={`Umrah · ${o.mode}`} title={o.name} text={o.summary} image={o.image} crumbs={[{ label: "Umrah", href: "/umrah" }, { label: o.name }]}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href={o.rates ? "#rates" : "#enquire"} className="btn btn-dark">{o.rates ? "Compare Packages & Prices" : "Ask About Your Visa"}</a>
          <Link href={enquiryHref(o.name)} className="btn btn-white">Get a Written Quote <ArrowRight size={16} aria-hidden /></Link>
        </div>
        <ul className="mt-5 grid gap-2 sm:grid-cols-2">{o.highlights.map((h) => <li key={h} className="flex items-center gap-2 text-sm font-medium text-ink-soft"><span className="grid size-5 shrink-0 place-items-center rounded-full bg-red text-white"><Check size={12} aria-hidden /></span>{h}</li>)}</ul>
      </PageHero>
      <SubNav items={nav} />
      <section className="section">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0 space-y-14">
            {o.rates && (
              <section id="rates" className="scroll-mt-48">
                <h2 className="h2 mb-5 !text-[28px] md:!text-[32px]">Package Options &amp; <span className="accent">Room Rates</span></h2>
                <div className="overflow-x-auto rounded-2xl border border-line">
                  <table className="w-full min-w-[520px] text-left text-[15px]">
                    <caption className="sr-only">Sample room rates per person</caption>
                    <thead className="bg-ink font-display text-white"><tr><th scope="col" className="p-4 font-medium">Hotel Category</th><th scope="col" className="p-4 font-medium">Quad</th><th scope="col" className="p-4 font-medium">Triple</th><th scope="col" className="p-4 font-medium">Double</th></tr></thead>
                    <tbody>{o.rates.map((r) => <tr key={r.hotel} className="border-t border-line"><th scope="row" className="p-4 font-medium text-ink-soft">{r.hotel}</th><td className="p-4">{money(r.quad)}</td><td className="p-4">{money(r.triple)}</td><td className="p-4">{money(r.double)}</td></tr>)}</tbody>
                  </table>
                </div>
                <SampleNote className="mt-3">Sample per-person rates. We confirm hotels, dates and the total price in writing before you pay.</SampleNote>
              </section>
            )}
            <section id="included" className="scroll-mt-48">
              <h2 className="h2 mb-5 !text-[28px] md:!text-[32px]">What's <span className="accent">Included</span></h2>
              <InclusionsBlock included={o.included} excluded={o.notIncluded} includedTitle="Included" excludedTitle="Not Included" />
            </section>
            {o.itinerary && (
              <section id="itinerary" className="scroll-mt-48">
                <h2 className="h2 mb-6 !text-[28px] md:!text-[32px]">Your Makkah &amp; Madinah <span className="accent">Itinerary</span></h2>
                <div className="pl-3 md:pl-4"><ItineraryList days={o.itinerary} /></div>
              </section>
            )}
            <FaqBlock items={o.faqs} />
            <section id="enquire" className="scroll-mt-48">
              <EnquiryForm about={o.name} title={`Enquire: ${o.name}`} showTripFields messagePlaceholder="Departure emirate, preferred dates, number of travellers and room preference" />
            </section>
          </div>
          <div className="lg:sticky lg:top-44"><PriceCard about={o.name} price={lowest} note="quad sharing" /></div>
        </div>
      </section>
      <CtaBand title="Speak with Our" accent="Umrah Team" text="We'll guide you through the options for your dates." about={o.name} />
    </>
  );
}
