import type { Metadata } from "next";
import { Suspense } from "react";
import { media } from "@/content/media";
import { packages } from "@/content/packages";
import { ToursBrowser } from "@/components/listing/browsers";
import { CtaBand } from "@/components/detail/blocks";
import { PageHero } from "@/components/ui/primitives";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Tour Packages", description: "Browse Sterling Travels holiday and group tour packages from the UAE." };

export default function ToursPage() {
  return (
    <>
      <PageHero eyebrow="Tour Packages" title="Holiday Packages" accent="from the UAE" text="Compare trips by destination, length and price, then ask us to tailor one to you." image={media.switzerland} crumbs={[{ label: "Tours" }]} />
      <section className="section !pt-8">
        <div className="wrap"><Suspense fallback={<GridSkeleton />}><ToursBrowser items={packages} /></Suspense></div>
      </section>
      <CtaBand title="Want Something" accent="Different?" text="We can adapt any trip, or build one from scratch." />
    </>
  );
}
