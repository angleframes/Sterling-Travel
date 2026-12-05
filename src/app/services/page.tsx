import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { Breadcrumbs, Photo, Reveal } from "@/components/ui/primitives";
import { NamedIcon } from "@/components/ui/icons";
import { CtaBand } from "@/components/detail/blocks";

export const metadata: Metadata = { title: "Our Services", description: "Visa assistance, holidays, flights, hotels, document attestation and travel insurance." };

export default function ServicesPage() {
  return (
    <>
      <section className="bg-cream pb-12 pt-[140px] md:pt-[160px]">
        <div className="wrap">
          <Breadcrumbs items={[{ label: "Services" }]} />
          <h1 className="mt-6 max-w-2xl text-[clamp(2.2rem,5vw,3.6rem)] leading-[1.05]">Everything a trip needs, <span className="script text-[1.2em] text-red">in one place.</span></h1>
          <p className="mt-4 max-w-xl text-[17px] text-ink-soft">Use one service or all six. Either way you deal with one team.</p>
        </div>
      </section>
      <section className="section">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 3) * 70} className="h-full">
              <Link href={`/services/${s.slug}`} className="card lift zoom group flex h-full flex-col overflow-hidden">
                <div className="relative h-44 overflow-hidden">
                  <Photo src={s.image} alt="" sizes="400px" />
                  <span className="absolute left-4 top-4 grid size-12 place-items-center rounded-2xl bg-white text-red shadow-card"><NamedIcon name={s.icon} size={22} /></span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h2 className="text-xl transition group-hover:text-red">{s.name}</h2>
                  <p className="mt-1.5 text-[14.5px]">{s.short}</p>
                  <span className="mt-auto flex items-center gap-1 pt-4 text-sm font-semibold text-red">Learn more <ArrowUpRight size={15} aria-hidden /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand title="Need more than one?" accent="Just ask once." text="Tell us everything your trip needs and we'll put it in one quote." />
    </>
  );
}
