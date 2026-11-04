import type { Metadata } from "next";
import { media } from "@/content/media";
import { specialPackages } from "@/content/packages";
import { CtaBand } from "@/components/detail/blocks";
import { SpecialCard } from "@/components/ui/cards";
import { PageHero, Reveal, SampleNote } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Special Tours", description: "Fixed-departure group tours timed around holidays, school breaks and long weekends." };

export default function SpecialToursPage() {
  return (
    <>
      <PageHero eyebrow="Special Tours" title="Celebrate Together," accent="Travel Better" text="Fixed-departure group tours for holidays, school breaks and long weekends." image={media.helsinki} crumbs={[{ label: "Special Tours" }]} />
      <section className="section !pt-8">
        <div className="wrap">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{specialPackages.map((p, i) => <Reveal key={p.slug} delay={i * 70}><SpecialCard p={p} /></Reveal>)}</div>
          <SampleNote className="mt-5 justify-center" />
        </div>
      </section>
      <CtaBand title="Travelling With" accent="a Group?" text="Family, friends or colleagues, we can arrange a private departure too." about="Private group tour" />
    </>
  );
}
