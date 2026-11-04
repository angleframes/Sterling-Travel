import Link from "next/link";
import { ArrowRight, Check, Mail, Phone, ShieldCheck, X } from "lucide-react";
import { enquiryHref, site, telHref, whatsappHref } from "@/config/site";
import type { Faq, ItineraryDay } from "@/content/types";
import { money } from "@/lib/format";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Accordion, Reveal, SampleNote } from "@/components/ui/primitives";

/** The sticky price/contact card from detail pages. */
export function PriceCard({ about, price, unit = "per person", note, label = "Starting from" }: { about: string; price?: number; unit?: string; note?: string; label?: string }) {
  const msg = `Hello ${site.name}, I'm interested in: ${about}. Please share availability and the current price.`;
  return (
    <aside className="overflow-hidden rounded-[22px] bg-ink p-2.5 text-white shadow-lift" aria-label="Enquire about this trip">
      <div className="rounded-[18px] bg-white p-5 text-body">
        <p className="font-display text-sm italic text-red-dark">Plan Your Trip</p>
        {price ? (
          <>
            <p className="mt-1 font-display text-[15px] text-ink-soft">{label}</p>
            <p className="font-display text-[32px] font-semibold leading-tight text-red-dark">{money(price)}</p>
            <p className="text-xs">{unit}{note ? `, ${note}` : ""}</p>
          </>
        ) : (
          <p className="mt-1 font-display text-2xl text-ink-soft">Get a personal quote</p>
        )}
        <SampleNote className="mt-2">Sample figure. Your written quote confirms the actual price.</SampleNote>
        <Link href={enquiryHref(about)} className="btn btn-primary mt-4 w-full"><Mail size={16} aria-hidden />Enquire Now</Link>
        <div className="mt-2.5 grid grid-cols-2 gap-2.5">
          <a href={telHref} className="btn btn-outline !min-h-11 !px-2 !text-sm"><Phone size={15} aria-hidden />Call</a>
          <a href={whatsappHref(msg)} target="_blank" rel="noreferrer" className="btn !min-h-11 border-[#25d366] !px-2 !text-sm text-ink hover:bg-[#25d366]"><WhatsAppIcon size={16} />WhatsApp</a>
        </div>
        <p className="mt-3 flex items-start gap-1.5 text-xs"><ShieldCheck size={14} className="mt-0.5 shrink-0 text-red" aria-hidden />Nothing is booked until you approve a written quote.</p>
      </div>
      <div className="p-4 text-center">
        <p className="font-display font-medium text-yellow">Need help planning?</p>
        <p className="mt-1 text-xs text-white/80">Tell us what you have in mind and we'll tailor it for you.</p>
      </div>
    </aside>
  );
}

export function ItineraryList({ days }: { days: ItineraryDay[] }) {
  return (
    <ol className="relative space-y-4 border-l-2 border-dashed border-red/30 pl-6 md:pl-8">
      {days.map((d, i) => (
        <li key={i} className="relative">
          <span className="absolute -left-[42px] top-4 grid size-9 place-items-center rounded-full bg-red font-display text-xs font-semibold text-white ring-4 ring-white md:-left-[50px]">{String(i + 1).padStart(2, "0")}</span>
          <div className="card p-4 md:p-5">
            <h3 className="text-[18px]"><span className="text-red-dark">Day {i + 1}</span> <span className="text-muted">·</span> {d.title}</h3>
            <p className="mt-1.5 text-[15px] leading-relaxed">{d.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export function InclusionsBlock({ included, excluded, includedTitle = "What's Included", excludedTitle = "What's Not Included" }: { included: string[]; excluded: string[]; includedTitle?: string; excludedTitle?: string }) {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-2xl border border-line bg-white p-5 md:p-6">
        <h3 className="text-xl">{includedTitle}</h3>
        <ul className="mt-3 space-y-2.5">{included.map((x) => <li key={x} className="flex gap-2.5 text-[15px]"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-red text-white"><Check size={12} aria-hidden /></span>{x}</li>)}</ul>
      </div>
      <div className="rounded-2xl border border-line bg-paper p-5 md:p-6">
        <h3 className="text-xl">{excludedTitle}</h3>
        <ul className="mt-3 space-y-2.5">{excluded.map((x) => <li key={x} className="flex gap-2.5 text-[15px]"><span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-ink text-white"><X size={12} aria-hidden /></span>{x}</li>)}</ul>
      </div>
    </div>
  );
}

export function FaqBlock({ items, title = "Frequently Asked Questions" }: { items: Faq[]; title?: string }) {
  return (
    <section id="faqs" className="scroll-mt-48">
      <h2 className="h2 mb-5 !text-[28px] md:!text-[32px]">{title}</h2>
      <Accordion items={items} />
    </section>
  );
}

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((s, i) => (
        <Reveal key={s.title} delay={i * 70} className="h-full">
          <li className="card h-full list-none p-5">
            <span className="grid size-10 place-items-center rounded-full bg-yellow font-display font-semibold text-black">{i + 1}</span>
            <h3 className="mt-3 text-lg">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed">{s.text}</p>
          </li>
        </Reveal>
      ))}
    </ol>
  );
}

export function CtaBand({ title, accent, text, about }: { title: string; accent?: string; text: string; about?: string }) {
  return (
    <section className="py-12 lg:py-16">
      <div className="wrap">
        <Reveal>
          <div className="flex flex-col items-start justify-between gap-6 rounded-[26px] bg-ink p-7 text-white md:flex-row md:items-center md:p-10">
            <div className="max-w-xl">
              <h2 className="text-[28px] leading-tight !text-white md:text-[34px]">{title} {accent && <span className="text-yellow">{accent}</span>}</h2>
              <p className="mt-2 text-white/85">{text}</p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <Link href={enquiryHref(about)} className="btn btn-primary">Send an Enquiry <ArrowRight size={16} aria-hidden /></Link>
              <a href={whatsappHref(about ? `Hello ${site.name}, I'm interested in: ${about}.` : undefined)} target="_blank" rel="noreferrer" className="btn btn-white"><WhatsAppIcon size={18} className="text-[#128c4b]" />WhatsApp</a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
