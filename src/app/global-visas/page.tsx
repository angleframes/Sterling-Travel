import type { Metadata } from "next";
import { Suspense } from "react";
import { ClipboardCheck, FileSearch, Globe2, Headset } from "lucide-react";
import { media } from "@/content/media";
import { visaFaqs, visaProcess, visas } from "@/content/visas";
import { CtaBand, FaqBlock, Steps } from "@/components/detail/blocks";
import { VisasBrowser } from "@/components/listing/browsers";
import { PageHero, SectionHeading } from "@/components/ui/primitives";
import { GridSkeleton } from "@/components/ui/Skeleton";

export const metadata: Metadata = { title: "Global Visa Services", description: "Visa application support from the UAE for destinations across Europe, Asia, the Americas and beyond." };

const values = [
  { title: "Checklists for Your Case", text: "Requirements depend on your nationality and residence. We tailor your list.", Icon: ClipboardCheck },
  { title: "Document Review", text: "We check your file for gaps before you submit it.", Icon: FileSearch },
  { title: "Wide Coverage", text: `Support for ${visas.length} countries, and we can look into others on request.`, Icon: Globe2 },
  { title: "Real Support", text: "Ask questions by phone, WhatsApp or email at any stage.", Icon: Headset },
];

export default function GlobalVisasPage() {
  return (
    <>
      <PageHero eyebrow="Global Visa Services" title="Global Visa Assistance" accent="from the UAE" text="Planning an international trip? We help you understand the requirements, prepare your documents and find the right route to apply." image={media.passportStamps} crumbs={[{ label: "Global Visa" }]} />
      <section className="section !pt-8">
        <div className="wrap">
          <SectionHeading center title="Choose Your" accent="Destination" />
          <Suspense fallback={<GridSkeleton />}><VisasBrowser items={visas} /></Suspense>
        </div>
      </section>
      <section className="bg-paper py-14 lg:py-20">
        <div className="wrap">
          <SectionHeading center title="Visa Help" accent="You Can Count On" text="Decisions rest with embassies and immigration authorities. Our job is to help you submit a complete, carefully prepared application." />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ title, text, Icon }) => <div key={title} className="card p-5"><Icon size={26} className="text-red" aria-hidden /><h3 className="mt-3 text-lg">{title}</h3><p className="mt-1.5 text-sm leading-relaxed">{text}</p></div>)}
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <SectionHeading center title="How It" accent="Works" />
          <Steps steps={visaProcess} />
          <div className="mx-auto mt-14 max-w-3xl"><FaqBlock items={visaFaqs} /></div>
        </div>
      </section>
      <CtaBand title="Let's Get Your" accent="Visa Started" text="Tell us your nationality, destination and travel dates." about="Global visa assistance" />
    </>
  );
}
