import type { Metadata } from "next";
import { Mail, Phone, ShieldCheck } from "lucide-react";
import { mailHref, site, telHref, whatsappHref } from "@/config/site";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/icons";
import { Breadcrumbs } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Send an Enquiry", description: `Tell ${site.name} about your travel plans and receive a tailored quote.` };

type Props = { searchParams: Promise<{ about?: string | string[] }> };

export default async function EnquiryPage({ searchParams }: Props) {
  const raw = (await searchParams).about;
  const about = typeof raw === "string" ? raw.slice(0, 200) : undefined;
  return (
    <section className="bg-paper pb-16 pt-[150px] md:pt-[180px]">
      <div className="wrap">
        <Breadcrumbs items={[{ label: "Enquiry" }]} />
        <div className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
          <div>
            <h1 className="h1 mb-3">{about ? <>Enquire About <span className="accent">{about}</span></> : <>Tell Us About <span className="accent">Your Trip</span></>}</h1>
            <p className="mb-6 text-[17px]">The more you share, the better we can help. We'll follow up with options and a written quote.</p>
            <EnquiryForm about={about} showTripFields title="Your Details" />
          </div>
          <aside className="space-y-4 lg:sticky lg:top-40">
            <div className="rounded-3xl bg-ink p-6 text-white">
              <h2 className="text-2xl !text-white">Prefer to <span className="text-yellow">Talk?</span></h2>
              <p className="mt-2 text-sm text-white/80">{site.office.hours}</p>
              <div className="mt-4 space-y-2.5">
                <a href={telHref} className="btn btn-white w-full"><Phone size={16} aria-hidden />{site.phone.display}</a>
                <a href={whatsappHref(about ? `Hello ${site.name}, I'm interested in: ${about}.` : undefined)} target="_blank" rel="noreferrer" className="btn btn-primary w-full"><WhatsAppIcon size={18} />Chat on WhatsApp</a>
                <a href={mailHref} className="btn w-full border-white/40 text-white hover:bg-white/10"><Mail size={16} aria-hidden />Email Us</a>
              </div>
            </div>
            <p className="flex gap-2 rounded-2xl bg-white p-4 text-sm shadow-sm"><ShieldCheck size={18} className="mt-0.5 shrink-0 text-red" aria-hidden />Sending this form doesn't create a booking or a payment. Prices and availability are confirmed in your written quote.</p>
          </aside>
        </div>
      </div>
    </section>
  );
}
