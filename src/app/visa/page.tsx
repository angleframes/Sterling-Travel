import type { Metadata } from "next";
import { ClipboardCheck, FileUp, PlaneTakeoff } from "lucide-react";
import { media } from "@/content/media";
import { nearbyVisas, popularVisas, visaFaqs, visaRegions, visas } from "@/content/visas";
import { VisaCard } from "@/components/ui/cards";
import { Accordion, Breadcrumbs, Carousel, Photo, Reveal } from "@/components/ui/primitives";
import { VisaSearch } from "@/components/visa/VisaSearch";
import { VisaExplorer } from "@/components/visa/VisaExplorer";
import { CtaBand } from "@/components/detail/blocks";

export const metadata: Metadata = {
  title: "Visa Assistance for Indian Travellers",
  description: `Tourist, business and family-visit visa help for ${visas.length} countries, with checklists made for Indian passport holders.`,
};

function Row({ title, sub, items }: { title: string; sub: string; items: typeof visas }) {
  return (
    <div className="mt-12 first:mt-0">
      <div className="mb-1 flex items-end justify-between gap-4">
        <div>
          <h2 className="text-2xl md:text-[28px]">{title}</h2>
          <p className="mt-1 text-sm">{sub}</p>
        </div>
      </div>
      <Carousel label={title} itemClass="w-[62%] sm:w-[38%] md:w-[30%] lg:w-[calc(20%-16px)]">
        {items.map((v) => <VisaCard key={v.slug} v={v} />)}
      </Carousel>
    </div>
  );
}

export default function VisaPage() {
  return (
    <>
      {/* Hero: rounded photo panel with the search card on top */}
      <section className="pt-[118px]">
        <div className="mx-auto max-w-[1440px] px-3 md:px-5">
          <div className="relative overflow-hidden rounded-[32px] px-4 pb-12 pt-10 md:pb-16 md:pt-14">
            <Photo src={media.clouds} alt="" priority sizes="100vw" />
            <div className="absolute inset-0 bg-gradient-to-b from-night/55 via-night/30 to-night/60" />
            <div className="relative mx-auto max-w-4xl text-center text-white">
              <div className="flex justify-center [&_a]:!text-white/90 [&_span]:!text-yellow [&_svg]:!text-white/60"><Breadcrumbs items={[{ label: "Visa" }]} /></div>
              <h1 className="mt-5 text-[clamp(2.2rem,5vw,4rem)] leading-[1.05] !text-white">Your passport, <span className="script text-[1.2em] text-yellow">sorted.</span></h1>
              <p className="mx-auto mt-3 max-w-lg text-white/85">Visa help for {visas.length} countries. Pick a destination to see what you'll need as an Indian passport holder.</p>
              <div className="mt-8"><VisaSearch items={visas} /></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <Row title="Most requested" sub="The visas our travellers ask about most." items={popularVisas} />
          <Row title="Short flights from Kerala" sub="Good for a long weekend or a first trip abroad." items={nearbyVisas} />
        </div>
      </section>

      {/* Every country */}
      <section id="countries" className="bg-cream/70 py-14 lg:py-20">
        <div className="wrap">
          <Reveal>
            <p className="eyebrow mb-2">All destinations</p>
            <h2 className="h2 mb-7">Browse all <span className="text-red">{visas.length} visa pages</span></h2>
          </Reveal>
          <VisaExplorer items={visas} regions={visaRegions} />
        </div>
      </section>

      {/* Three steps */}
      <section className="section">
        <div className="wrap">
          <div className="grid items-center gap-8 overflow-hidden rounded-[28px] bg-[#eef4fb] p-7 md:p-12 lg:grid-cols-[1.1fr_1fr]">
            <div>
              <h2 className="h2">Get your visa in <span className="text-red">3 simple steps</span></h2>
              <p className="mt-3 text-[17px] font-semibold text-ink-soft">Send your documents. We take care of the process.</p>
              <p className="mt-2">You stay in Kerala; the paperwork comes to us over WhatsApp and email. You only visit a visa centre when biometrics or an interview are required.</p>
            </div>
            <ol className="grid gap-4 sm:grid-cols-3">
              {([[FileUp, "Upload documents", "Passport, photo and the checklist we send you."], [ClipboardCheck, "We review and file", "Checked twice, submitted once."], [PlaneTakeoff, "Get your decision", "We share updates until it's in your hands."]] as const).map(([I, t, d], i) => (
                <li key={t} className="relative rounded-2xl bg-white p-5 text-center shadow-card">
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-red px-2.5 py-0.5 font-display text-xs font-bold text-white">0{i + 1}</span>
                  <I size={30} className="mx-auto text-[#2a6fb0]" aria-hidden />
                  <h3 className="mt-3 text-[15px]">{t}</h3>
                  <p className="mt-1 text-[13px] leading-snug">{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="pb-6">
        <div className="wrap grid gap-10 lg:grid-cols-[340px_1fr]">
          <div>
            <p className="eyebrow mb-2">Good to know</p>
            <h2 className="h2">Visa <span className="text-red">questions</span></h2>
          </div>
          <Accordion items={visaFaqs} />
        </div>
      </section>

      <CtaBand title="Not sure which visa you need?" accent="Ask us." text="Tell us your destination and dates. We'll reply with the route and checklist for your case." about="Visa assistance" />
    </>
  );
}
