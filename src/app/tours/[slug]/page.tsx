import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Clock, MapPin, ShieldCheck } from "lucide-react";
import { enquiryHref, site, whatsappHref } from "@/config/site";
import { destinationBySlug } from "@/content/destinations";
import { defaultExclusions, defaultInclusions, defaultPackageFaqs, defaultPolicies, packageBySlug, packages } from "@/content/packages";
import { formatDate } from "@/lib/format";
import { CtaBand, FaqBlock, InclusionsBlock, ItineraryList, PriceCard } from "@/components/detail/blocks";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { PackageCard } from "@/components/ui/cards";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Breadcrumbs, Photo, SectionHeading, SubNav } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => packages.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = packageBySlug((await params).slug);
  if (!p) return {};
  return { title: p.title, description: p.summary, openGraph: { images: [p.image] } };
}

export default async function PackagePage({ params }: Props) {
  const p = packageBySlug((await params).slug);
  if (!p) notFound();
  const dest = destinationBySlug(p.destinationSlug);
  const related = packages.filter((x) => x.slug !== p.slug && x.kind === p.kind).slice(0, 4);
  return (
    <>
      <section className="bg-paper pb-10 pt-[140px] md:pt-[170px]">
        <div className="wrap">
          <div className="mb-5 rounded-2xl bg-white px-4 py-3 shadow-sm">
            <Breadcrumbs items={[{ label: p.kind === "special" ? "Special Tours" : "Tours", href: p.kind === "special" ? "/special-tours" : "/tours" }, ...(dest ? [{ label: dest.name, href: `/destinations/${dest.slug}` }] : []), { label: p.title }]} />
          </div>
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_370px]">
            <div className="min-w-0">
              <div className="relative aspect-[16/10] overflow-hidden rounded-[22px] shadow-card md:aspect-[16/9]">
                <Photo src={p.image} alt={p.title} priority sizes="(max-width: 1024px) 100vw, 800px" />
                <span className="chip absolute bottom-3 left-3 bg-black/75 text-white"><MapPin size={13} aria-hidden />{p.destination}</span>
              </div>
              <h1 className="h1 mt-6 !text-[clamp(1.9rem,3.2vw,2.75rem)]">{p.title}</h1>
              <ul className="mt-4 flex flex-wrap gap-2.5 text-sm font-medium text-ink-soft">
                <li className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm"><Clock size={15} className="text-red" aria-hidden />{p.nights} Nights / {p.days} Days</li>
                <li className="flex items-center gap-1.5 rounded-full bg-white px-3.5 py-2 shadow-sm"><CalendarDays size={15} className="text-red" aria-hidden />Next departure {formatDate(p.departure)}</li>
              </ul>
              <p className="mt-4 text-[17px] leading-relaxed">{p.summary}</p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <a href={whatsappHref(`Hello ${site.name}, I'd like to book: ${p.title}.`)} target="_blank" rel="noreferrer" className="btn btn-primary"><WhatsAppIcon size={18} />Book on WhatsApp</a>
                <Link href={enquiryHref(p.title)} className="btn btn-white">Contact Us <ArrowRight size={16} aria-hidden /></Link>
              </div>
            </div>
            <div className="lg:sticky lg:top-40"><PriceCard about={p.title} price={p.price} note="based on double occupancy" /></div>
          </div>
        </div>
      </section>

      <SubNav items={[{ label: "Itinerary", href: "#itinerary" }, { label: "Inclusions", href: "#inclusions" }, { label: "Policies", href: "#policies" }, { label: "FAQs", href: "#faqs" }, { label: "Enquire", href: "#enquire" }]} />

      <div className="wrap max-w-[960px]! space-y-14 py-14 lg:space-y-20 lg:py-20">
        <section id="itinerary" className="scroll-mt-48">
          <p className="eyebrow mb-2">Your Journey Day by Day</p>
          <h2 className="h2 mb-7">Trip <span className="accent">Itinerary</span></h2>
          <div className="pl-3 md:pl-4"><ItineraryList days={p.itinerary} /></div>
        </section>
        <section id="inclusions" className="scroll-mt-48">
          <h2 className="h2 mb-6">What's Included &amp; <span className="accent">What's Not</span></h2>
          <InclusionsBlock included={p.inclusions ?? defaultInclusions} excluded={p.exclusions ?? defaultExclusions} />
        </section>
        <section id="policies" className="scroll-mt-48">
          <h2 className="h2 mb-5">Policies &amp; <span className="accent">Terms</span></h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {defaultPolicies.map((x) => <li key={x} className="flex gap-2.5 rounded-xl bg-paper p-4 text-[15px]"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-red" aria-hidden />{x}</li>)}
          </ul>
        </section>
        <FaqBlock items={p.faqs ?? defaultPackageFaqs} />
        <section id="enquire" className="scroll-mt-48">
          <EnquiryForm about={p.title} title="Enquire About This Trip" intro="Send us your preferred dates and we'll confirm availability and the final price." showTripFields />
        </section>
      </div>

      <section className="bg-paper py-14">
        <div className="wrap">
          <SectionHeading title="Handpicked" accent="Holidays for You" action={<Link href="/tours" className="btn btn-white">All Packages <ArrowRight size={16} aria-hidden /></Link>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{related.map((x) => <PackageCard key={x.slug} p={x} />)}</div>
        </div>
      </section>
      <CtaBand title="Not Sure" accent="Where to Go?" text="Our team can help you narrow it down." />
    </>
  );
}
