import { Info } from "lucide-react";
import { site } from "@/config/site";
import { Breadcrumbs } from "@/components/ui/primitives";

export function LegalPage({ title, sections }: { title: string; sections: { heading: string; text: string }[] }) {
  return (
    <section className="pb-16 pt-[150px] md:pt-[180px]">
      <div className="wrap max-w-[800px]!">
        <Breadcrumbs items={[{ label: title }]} />
        <h1 className="h1 mt-5">{title}</h1>
        {site.showSampleNotices && (
          <p className="mt-4 flex gap-2 rounded-xl bg-yellow-tint p-4 text-sm text-ink-soft"><Info size={18} className="mt-0.5 shrink-0" aria-hidden />This is a starting template. Please have it reviewed by a qualified adviser and completed with your company details before launch.</p>
        )}
        <div className="prose-s mt-6">
          {sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2><p>{s.text}</p></section>)}
        </div>
      </div>
    </section>
  );
}
