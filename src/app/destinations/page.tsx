import type { Metadata } from "next";
import { Suspense } from "react";
import { destinations } from "@/content/destinations";
import { media } from "@/content/media";
import { DestinationsBrowser } from "@/components/listing/browsers";
import { CtaBand } from "@/components/detail/blocks";
import { PageHero } from "@/components/ui/primitives";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = {
  title: "Destinations",
  description: "Browse holiday destinations from the UAE, from nearby city breaks to long-haul adventures.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero title="Explore the World with" accent="Sterling Travels" text="From vibrant cities to quiet beaches, find a destination that feels right for your next trip." image={media.italy2} crumbs={[{ label: "Destinations" }]} />
      <section className="section !pt-8">
        <div className="wrap">
          <Suspense fallback={<GridSkeleton />}><DestinationsBrowser items={destinations} /></Suspense>
        </div>
      </section>
      <CtaBand title="Not Sure" accent="Where to Go?" text="Tell us your dates, budget and travel style, and we'll suggest a few ideas." />
    </>
  );
}
