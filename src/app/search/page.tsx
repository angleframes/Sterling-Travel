import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchClient } from "@/components/listing/SearchClient";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Search", description: "Search tours, destinations, visas and activities.", robots: { index: false } };

export default function SearchPage() {
  return (
    <section className="min-h-[70vh] bg-paper pb-16 pt-[160px] md:pt-[190px]">
      <div className="wrap">
        <div className="mb-7 text-center">
          <h1 className="h1">Where to <span className="accent">Next?</span></h1>
          <p className="mt-2 text-[17px]">Search our tours, destinations, visas and activities.</p>
        </div>
        <Suspense fallback={<GridSkeleton count={6} />}><SearchClient /></Suspense>
      </div>
    </section>
  );
}
