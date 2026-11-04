"use client";

import { useState } from "react";
import { AlertTriangle, CheckCircle2, Loader2, Mail, Send } from "lucide-react";
import { mailHref, site, whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";

type Values = { name: string; email: string; phone: string; subject: string; travelDate: string; travellers: string; message: string; website: string };
type Errors = Partial<Record<keyof Values, string>>;
type Status = "idle" | "sending" | "success" | "not_configured" | "error";

const initial: Values = { name: "", email: "", phone: "", subject: "", travelDate: "", travellers: "", message: "", website: "" };

export function validate(v: Values): Errors {
  const e: Errors = {};
  if (v.name.trim().length < 2) e.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) e.email = "Please enter a valid email address.";
  if (v.phone.trim() && !/^[+\d][\d\s()-]{6,19}$/.test(v.phone.trim())) e.phone = "Please enter a valid phone number, or leave this blank.";
  if (v.message.trim().length < 10) e.message = "Please tell us a little more (at least 10 characters).";
  return e;
}

export function EnquiryForm({
  about, title = "Send an Enquiry", intro, showTripFields = false, messagePlaceholder = "Tell us your destination, dates and number of travellers", dark = false,
}: { about?: string; title?: string; intro?: string; showTripFields?: boolean; messagePlaceholder?: string; dark?: boolean }) {
  const [v, setV] = useState<Values>({ ...initial, subject: about ?? "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV((p) => ({ ...p, [k]: e.target.value }));
    if (errors[k]) setErrors((p) => ({ ...p, [k]: undefined }));
  };

  const summary = `Hello ${site.name}, my name is ${v.name || "(your name)"}.${v.subject ? ` I'm asking about: ${v.subject}.` : ""}${v.message ? ` ${v.message}` : ""}`;

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(v);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(v) });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setStatus("success");
        return;
      }
      if (res.status === 503 && data.code === "not_configured") {
        setStatus("not_configured");
        return;
      }
      if (res.status === 422 && data.errors) {
        setErrors(data.errors);
        setStatus("idle");
        return;
      }
      setErrorMsg(data.message ?? "Something went wrong and your enquiry was not sent.");
      setStatus("error");
    } catch {
      setErrorMsg("We couldn't reach the server, so your enquiry was not sent.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div role="status" className="rounded-2xl border border-line bg-white p-7 text-center">
        <CheckCircle2 size={44} className="mx-auto text-red" aria-hidden />
        <h2 className="mt-3 text-2xl">Enquiry sent</h2>
        <p className="mt-2 text-ink-soft">Thank you, {v.name.split(" ")[0]}. Our team has your message and will reply soon. Nothing has been booked or charged.</p>
        <button onClick={() => { setV({ ...initial, subject: about ?? "" }); setStatus("idle"); }} className="btn btn-outline mt-5">Send another enquiry</button>
      </div>
    );
  }

  const labelCls = dark ? "!text-white" : "";
  return (
    <form onSubmit={submit} noValidate aria-label={title} className={dark ? "rounded-3xl bg-ink p-5 text-white md:p-8" : "rounded-3xl border border-line bg-white p-5 shadow-card md:p-8"}>
      <h2 className={`text-2xl md:text-[28px] ${dark ? "!text-white" : ""}`}>{title}</h2>
      {intro && <p className={`mt-2 text-sm ${dark ? "text-white/80" : ""}`}>{intro}</p>}

      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Full name *" error={errors.name} cls={labelCls}><input id="name" name="name" autoComplete="name" className="input" value={v.name} onChange={set("name")} aria-invalid={!!errors.name} aria-describedby={errors.name ? "name-err" : undefined} placeholder="Your name" /></Field>
        <Field id="email" label="Email *" error={errors.email} cls={labelCls}><input id="email" name="email" type="email" autoComplete="email" className="input" value={v.email} onChange={set("email")} aria-invalid={!!errors.email} aria-describedby={errors.email ? "email-err" : undefined} placeholder="you@example.com" /></Field>
        <Field id="phone" label="Phone or WhatsApp" error={errors.phone} cls={labelCls}><input id="phone" name="phone" type="tel" autoComplete="tel" className="input" value={v.phone} onChange={set("phone")} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? "phone-err" : undefined} placeholder="+971 ..." /></Field>
        <Field id="subject" label="What is this about?" cls={labelCls}><input id="subject" name="subject" className="input" value={v.subject} onChange={set("subject")} placeholder="Holiday, visa, cruise, Umrah..." /></Field>
        {showTripFields && (
          <>
            <Field id="travelDate" label="Preferred travel date" cls={labelCls}><input id="travelDate" name="travelDate" type="date" className="input" value={v.travelDate} onChange={set("travelDate")} /></Field>
            <Field id="travellers" label="Number of travellers" cls={labelCls}><input id="travellers" name="travellers" inputMode="numeric" className="input" value={v.travellers} onChange={set("travellers")} placeholder="2 adults, 1 child" /></Field>
          </>
        )}
        <div className="sm:col-span-2">
          <Field id="message" label="Your message *" error={errors.message} cls={labelCls}><textarea id="message" name="message" rows={4} className="input" value={v.message} onChange={set("message")} aria-invalid={!!errors.message} aria-describedby={errors.message ? "message-err" : undefined} placeholder={messagePlaceholder} /></Field>
        </div>
        {/* Spam trap: hidden from people, tempting to bots. */}
        <div className="absolute -left-[9999px]" aria-hidden><label>Website<input name="website" tabIndex={-1} autoComplete="off" value={v.website} onChange={set("website")} /></label></div>
      </div>

      {status === "not_configured" && (
        <div role="alert" className="mt-5 rounded-xl border border-yellow bg-yellow-tint p-4 text-sm text-ink-soft">
          <p className="flex items-start gap-2 font-semibold"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-ink" aria-hidden />Your enquiry has not been sent.</p>
          <p className="mt-1">Online enquiries aren't connected yet. Please send your details directly:</p>
          <ContactFallback message={summary} />
        </div>
      )}
      {status === "error" && (
        <div role="alert" className="mt-5 rounded-xl border border-red bg-red-tint p-4 text-sm text-ink-soft">
          <p className="flex items-start gap-2 font-semibold"><AlertTriangle size={18} className="mt-0.5 shrink-0 text-red-dark" aria-hidden />{errorMsg}</p>
          <p className="mt-1">Please try again, or contact us directly:</p>
          <ContactFallback message={summary} />
        </div>
      )}

      <div className="mt-5 flex flex-wrap items-center gap-3">
        <button type="submit" disabled={status === "sending"} className="btn btn-primary w-full sm:w-auto">
          {status === "sending" ? <><Loader2 size={18} className="animate-spin" />Sending...</> : <><Send size={17} />Submit Enquiry</>}
        </button>
        <p className={`text-xs ${dark ? "text-white/70" : "text-muted"}`}>This is an enquiry, not a booking. No payment is taken.</p>
      </div>
    </form>
  );
}

function ContactFallback({ message }: { message: string }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      <a href={whatsappHref(message)} target="_blank" rel="noreferrer" className="btn btn-dark !min-h-10 !py-1.5 !text-sm"><WhatsAppIcon size={16} />WhatsApp</a>
      <a href={`${mailHref}?subject=${encodeURIComponent("Travel enquiry")}&body=${encodeURIComponent(message)}`} className="btn btn-outline !min-h-10 !py-1.5 !text-sm"><Mail size={16} />Email</a>
    </div>
  );
}

function Field({ id, label, error, children, cls = "" }: { id: string; label: string; error?: string; children: React.ReactNode; cls?: string }) {
  return (
    <div className="field">
      <label htmlFor={id} className={cls}>{label}</label>
      {children}
      {error && <p id={`${id}-err`} className="text-xs font-medium text-red-dark">{error}</p>}
    </div>
  );
}
