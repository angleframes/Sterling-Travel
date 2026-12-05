import type { Metadata } from "next";
import { Clock, Compass, Mail, MapPin, MessageCircleQuestion, Phone, Route, Stamp } from "lucide-react";
import { mailHref, site, telHref, whatsappHref } from "@/config/site";
import { media } from "@/content/media";
import { EnquiryForm } from "@/components/forms/EnquiryForm";
import { WhatsAppIcon } from "@/components/ui/icons";
import { PageHero } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Contact Us", description: `Get in touch with ${site.name} by phone, WhatsApp, email or our enquiry form.` };

const why = [
  { t: "Tailored Trips", d: "Plans shaped around your dates and budget.", I: Route },
  { t: "Visa Guidance", d: "Help with requirements and paperwork.", I: Stamp },
  { t: "Local Team", d: "A Kerala team that knows where you're flying from.", I: Compass },
  { t: "Quick Answers", d: "Ask us anything before you decide.", I: MessageCircleQuestion },
];

export default function ContactPage() {
  const channels = [
    { label: "Call Us", value: site.phone.display, href: telHref, Icon: Phone, external: false },
    { label: "WhatsApp", value: "Start a chat", href: whatsappHref(), Icon: WhatsAppIcon, external: true },
    { label: "Email", value: site.email, href: mailHref, Icon: Mail, external: false },
  ];
  return (
    <>
      <PageHero eyebrow="Contact Us" title="Let's Plan Your" accent="Next Journey" text="Have a question or ready to start planning? Send us a message and we'll help you from there." image={media.suitcase} crumbs={[{ label: "Contact Us" }]} />
      <section className="section !pt-6">
        <div className="wrap">
          <ul className="mb-8 grid gap-4 md:grid-cols-3">
            {channels.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a href={href} {...(external ? { target: "_blank", rel: "noreferrer" } : {})} className="card lift flex items-center gap-4 p-5">
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-ink text-yellow"><Icon size={20} /></span>
                  <span className="min-w-0"><span className="block text-xs">{label}</span><b className="block truncate font-display text-[17px] font-medium text-ink-soft">{value}</b></span>
                </a>
              </li>
            ))}
          </ul>
          <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)]">
            <EnquiryForm dark title="Send Us a Message" intro="Fill in the form and our team will get back to you." messagePlaceholder="How can we help you?" />
            <div>
              <h2 className="h2 !text-[28px] md:!text-[32px]">Why Contact <span className="accent">Sterling?</span></h2>
              <ul className="mt-5 space-y-3">
                {why.map(({ t, d, I }) => <li key={t} className="card flex items-center gap-4 p-4"><span className="grid size-11 shrink-0 place-items-center rounded-xl bg-red-tint text-red"><I size={20} aria-hidden /></span><span><b className="block font-display font-medium text-ink-soft">{t}</b><span className="text-sm">{d}</span></span></li>)}
              </ul>
              <div className="mt-5 glass rounded-2xl p-5">
                <h3 className="text-lg">Office Hours</h3>
                <p className="mt-1.5 flex items-center gap-2 text-[15px]"><Clock size={16} className="text-red" aria-hidden />{site.office.hours}</p>
                {site.office.address && (
                  <p className="mt-2 flex items-start gap-2 text-[15px]"><MapPin size={16} className="mt-1 shrink-0 text-red" aria-hidden />{site.office.address}</p>
                )}
                {site.office.mapsUrl && <a href={site.office.mapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline mt-3 !min-h-10 !py-1.5 !text-sm">Open in Maps</a>}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
