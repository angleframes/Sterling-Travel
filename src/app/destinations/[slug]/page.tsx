import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CalendarDays, Hotel, Plane, UtensilsCrossed } from "lucide-react";
import { destinationBySlug, destinations } from "@/content/destinations";
import { defaultPackageFaqs, packagesForDestination } from "@/content/packages";
import { enquiryHref } from "@/config/site";
import { CtaBand, FaqBlock } from "@/components/detail/blocks";
import { DestinationCard, PackageCard } from "@/components/ui/cards";
import { PageHero, Photo, Reveal, SampleNote, SectionHeading, SubNav } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => destinations.map((d) => ({ slug: d.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const d = destinationBySlug((await params).slug);
  if (!d) return {};
  return { title: `${d.name} Tour Packages from the UAE`, description: d.overview, openGraph: { images: [d.image] } };
}

export default async function DestinationPage({ params }: Props) {
  const d = destinationBySlug((await params).slug);
  if (!d) notFound();
  const offers = packagesForDestination(d.slug);
  const others = destinations.filter((x) => x.region === d.region && x.slug !== d.slug).slice(0, 4);
  const facts = [
    { title: "Best Time to Visit", text: d.bestTime, Icon: CalendarDays },
    { title: "Where to Stay", text: d.stay, Icon: Hotel },
    { title: "Flight from the UAE", text: `${d.flightTime} from Dubai, non-stop where available.`, Icon: Plane },
  ];
  return (
    <>
      <PageHero eyebrow={d.region} title={`${d.name} Tour Packages`} text={d.tagline} image={d.image} crumbs={[{ label: "Destinations", href: "/destinations" }, { label: d.name }]}>
        <div className="flex flex-col gap-3 sm:flex-row">
          <a href="#offers" className="btn btn-primary">View Packages <ArrowRight size={16} aria-hidden /></a>
          <Link href={enquiryHref(`${d.name} holiday`)} className="btn btn-white">Plan My Trip</Link>
        </div>
      </PageHero>
      <SubNav items={[{ label: "Offers", href: "#offers" }, { label: "Overview", href: "#overview" }, { label: "Travel Facts", href: "#facts" }, { label: "Things to Do", href: "#things" }, { label: "Food", href: "#food" }, { label: "FAQs", href: "#faqs" }]} />

      <section id="offers" className="section scroll-mt-48">
        <div className="wrap">
          <SectionHeading center eyebrow={`Featured ${d.name} Offers`} title="Holiday" accent="Packages" />
          {offers.length > 0 ? (
            <>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{offers.map((p) => <PackageCard key={p.slug} p={p} />)}</div>
              <SampleNote className="mt-4 justify-center" />
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-line p-8 text-center">
              <p className="font-display text-lg text-ink-soft">We build {d.name} trips to order</p>
              <p className="mt-1 text-sm">There's no fixed package listed right now, but we'd be happy to put one together for you.</p>
              <Link href={enquiryHref(`${d.name} holiday`)} className="btn btn-primary mt-4">Request a Tailored Trip</Link>
            </div>
          )}
        </div>
      </section>

      <section id="overview" className="scroll-mt-48 bg-paper py-14 lg:py-20">
        <div className="wrap grid items-center gap-8 lg:grid-cols-2">
          <Reveal>
            <h2 className="h2">Why Visit <span className="accent">{d.name}?</span></h2>
            <p className="mt-4 text-[17px] leading-relaxed">{d.overview}</p>
          </Reveal>
          <Reveal delay={100}><div className="relative aspect-[16/10] overflow-hidden rounded-[22px] shadow-lift"><Photo src={d.image2} alt={`A view of ${d.name}`} sizes="(max-width: 1024px) 100vw, 600px" /></div></Reveal>
        </div>
      </section>

      <section id="facts" className="section scroll-mt-48">
        <div className="wrap">
          <SectionHeading center title="Everything You" accent="Need to Know" />
          <div className="grid gap-5 md:grid-cols-3">
            {facts.map(({ title, text, Icon }) => (
              <div key={title} className="card p-6"><span className="grid size-12 place-items-center rounded-xl bg-red-tint text-red"><Icon size={22} aria-hidden /></span><h3 className="mt-4 text-xl">{title}</h3><p className="mt-2 text-[15px] leading-relaxed">{text}</p></div>
            ))}
          </div>
          <SampleNote className="mt-4 justify-center">Travel times are approximate. Check your flight details when you book.</SampleNote>
        </div>
      </section>

      <section id="things" className="scroll-mt-48 bg-paper py-14 lg:py-20">
        <div className="wrap">
          <SectionHeading center title="Best Things to Do in" accent={d.name} />
          <div className="grid gap-5 md:grid-cols-3">
            {d.things.map((t, i) => <Reveal key={t.title} delay={i * 70} className="h-full"><div className="card h-full border-t-4 border-red p-6"><h3 className="text-xl">{t.title}</h3><p className="mt-2 text-[15px] leading-relaxed">{t.text}</p></div></Reveal>)}
          </div>
        </div>
      </section>

      <section id="food" className="section scroll-mt-48">
        <div className="wrap max-w-3xl!">
          <div className="text-center">
            <h2 className="h2">Food &amp; Drink to <span className="accent">Try</span></h2>
            <ul className="mt-6 flex flex-wrap justify-center gap-3">
              {d.food.map((f) => <li key={f} className="flex items-center gap-2 rounded-full border border-line px-4 py-2 text-[15px] font-medium text-ink-soft"><UtensilsCrossed size={15} className="text-red" aria-hidden />{f}</li>)}
            </ul>
          </div>
          <div className="mt-14"><FaqBlock items={d.faqs ?? defaultPackageFaqs} /></div>
        </div>
      </section>

      {others.length > 0 && (
        <section className="bg-paper py-14">
          <div className="wrap">
            <SectionHeading title="More in" accent={d.region} action={<Link href="/destinations" className="btn btn-white">All Destinations <ArrowRight size={16} aria-hidden /></Link>} />
            <div className="grid grid-cols-2 gap-4 md:grid-cols-4">{others.map((x) => <DestinationCard key={x.slug} d={x} />)}</div>
          </div>
        </section>
      )}
      <CtaBand title={`Ready for ${d.name}?`} text="Share your dates and we'll send a tailored suggestion." about={`${d.name} holiday`} />
    </>
  );
}
