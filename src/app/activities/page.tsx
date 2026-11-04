import type { Metadata } from "next";
import { Suspense } from "react";
import { activities } from "@/content/experiences";
import { media } from "@/content/media";
import { CtaBand } from "@/components/detail/blocks";
import { ActivitiesBrowser } from "@/components/listing/browsers";
import { PageHero } from "@/components/ui/primitives";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "UAE Attractions & Activities", description: "Desert safaris, dhow cruises, adventures, city tours and dining across the UAE." };

export default function ActivitiesPage() {
  return (
    <>
      <PageHero eyebrow="Attractions & Activities" title="Unforgettable Days Out" accent="Across the UAE" text="Desert safaris, sunset cruises, city tours and big adventures. Filter by type or emirate to find your favourite." image={media.safariSuv} crumbs={[{ label: "Activities" }]} />
      <section className="section !pt-8">
        <div className="wrap"><Suspense fallback={<GridSkeleton />}><ActivitiesBrowser items={activities} /></Suspense></div>
      </section>
      <CtaBand title="Planning for" accent="a Group?" text="Tell us your numbers and dates and we'll put together a quote." about="UAE activities" />
    </>
  );
}
