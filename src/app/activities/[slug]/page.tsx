import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Clock, Info, MapPin } from "lucide-react";
import { activities, activityBySlug } from "@/content/experiences";
import { FaqBlock, InclusionsBlock, PriceCard } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { ActivityCard } from "@/components/ui/cards";
import { PageHero, SectionHeading } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => activities.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = activityBySlug((await params).slug);
  if (!a) return {};
  return { title: `${a.name}, ${a.emirate}`, description: a.summary, openGraph: { images: [a.image] } };
}

export default async function ActivityPage({ params }: Props) {
  const a = activityBySlug((await params).slug);
  if (!a) notFound();
  const related = activities.filter((x) => x.slug !== a.slug && (x.category === a.category || x.emirate === a.emirate)).slice(0, 4);
  return (
    <>
      <PageHero eyebrow={a.badge} title={a.name} text={a.summary} image={a.image} crumbs={[{ label: "Activities", href: "/activities" }, { label: a.name }]}>
        <ul className="flex flex-wrap gap-2.5 text-sm font-medium text-ink-soft">
          <li className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm"><Clock size={15} className="text-red" aria-hidden />{a.duration}</li>
          <li className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm"><MapPin size={15} className="text-red" aria-hidden />{a.emirate}</li>
        </ul>
      </PageHero>
      <section className="section !pt-6">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_350px]">
          <div className="min-w-0 space-y-10">
            <div>
              <h2 className="h2 mb-4 !text-[28px] md:!text-[32px]">Experience <span className="accent">Highlights</span></h2>
              <ul className="grid gap-3 sm:grid-cols-3">{a.features.map((f) => <li key={f} className="flex items-center gap-2 rounded-xl border border-line p-4 font-medium text-ink-soft"><CheckCircle2 size={18} className="shrink-0 text-red" aria-hidden />{f}</li>)}</ul>
            </div>
            <InclusionsBlock included={a.included} excluded={a.notIncluded} />
            <div>
              <h2 className="h2 mb-4 !text-[28px] md:!text-[32px]">Important <span className="accent">Information</span></h2>
              <ul className="space-y-2.5">{a.know.map((k) => <li key={k} className="flex gap-2.5 text-[15px]"><Info size={18} className="mt-0.5 shrink-0 text-red" aria-hidden />{k}</li>)}</ul>
            </div>
            <FaqBlock items={[
              { q: "How do I book?", a: "Send us your date and group size. We'll confirm availability and the total price before you pay." },
              { q: "Can I add a private transfer?", a: "Usually, yes. Tell us where you're staying and we'll include it in your quote." },
            ]} />
            <EnquiryForm about={a.name} title="Check Availability" showTripFields messagePlaceholder="Your preferred date, hotel area and any special requests" />
          </div>
          <div className="lg:sticky lg:top-40"><PriceCard about={a.name} price={a.price} unit={`per ${a.unit.toLowerCase()}`} label="From" /></div>
        </div>
      </section>
      {related.length > 0 && (
        <section className="bg-paper py-14"><div className="wrap"><SectionHeading title="You May" accent="Also Like" /><div className="grid gap-x-5 gap-y-7 sm:grid-cols-2 lg:grid-cols-4">{related.map((x) => <ActivityCard key={x.slug} a={x} />)}</div></div></section>
      )}
    </>
  );
}
