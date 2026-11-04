import type { Metadata } from "next";
import { Suspense } from "react";
import { site } from "@/config/site";
import { EnquiryContent } from "@/components/forms/EnquiryContent";
import { Breadcrumbs } from "@/components/ui/primitives";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Send an Enquiry", description: `Tell ${site.name} about your travel plans and receive a tailored quote.` };

export default function EnquiryPage() {
  return (
    <section className="bg-paper pb-16 pt-[130px] md:pt-[152px]">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Enquiry" }]} />
        <Suspense fallback={<div className="mt-6"><GridSkeleton count={4} /></div>}><EnquiryContent /></Suspense>
      </div>
    </section>
  );
}
