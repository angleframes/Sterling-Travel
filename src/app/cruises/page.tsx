import type { Metadata } from "next";
import { Suspense } from "react";
import { cruises } from "@/content/experiences";
import { media } from "@/content/media";
import { CtaBand } from "@/components/detail/blocks";
import { CruisesBrowser } from "@/components/listing/browsers";
import { PageHero, SectionHeading } from "@/components/ui/primitives";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Cruise Holidays", description: "Short Gulf sailings and longer voyages around the Mediterranean, Northern Europe and Asia." };

export default function CruisesPage() {
  return (
    <>
      <PageHero eyebrow="Cruise Holidays" title="Explore the World's" accent="Great Sea Routes" text="Short Gulf breaks and long-haul voyages, with one cabin to unpack in and a new view each morning." image={media.cruiseSea} crumbs={[{ label: "Cruises" }]} />
      <section className="section !pt-8">
        <div className="wrap">
          <SectionHeading center eyebrow="Popular Cruises" title="Top" accent="Cruises" />
          <Suspense fallback={<GridSkeleton />}><CruisesBrowser items={cruises} /></Suspense>
        </div>
      </section>
      <CtaBand title="First Time" accent="Cruising?" text="We'll help you pick the right ship, route and cabin." about="Cruise holiday" />
    </>
  );
}
