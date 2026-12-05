"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { CalendarDays, Globe2, Search } from "lucide-react";
import type { Visa } from "@/content/types";

const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Country + month picker. The month is passed to the enquiry so our team can check appointment timing. */
export function VisaSearch({ items }: { items: Visa[] }) {
  const router = useRouter();
  const [slug, setSlug] = useState("");
  const [month, setMonth] = useState("");
  const sorted = [...items].sort((a, b) => a.country.localeCompare(b.country));
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (slug) router.push(`/visa/${slug}${month ? `?month=${month}` : ""}`);
      }}
      className="rounded-3xl bg-white p-5 text-left shadow-lift md:p-6"
    >
      <h2 className="text-xl md:text-2xl">Find your visa</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">
        <label className="flex min-h-[60px] items-center gap-3 rounded-2xl border border-line px-4 focus-within:border-red">
          <Globe2 size={18} className="shrink-0 text-red" aria-hidden />
          <span className="flex w-full flex-col">
            <span className="text-[11px] text-muted">Where are you going?</span>
            <select required value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full cursor-pointer bg-transparent text-[15px] font-medium text-ink outline-none">
              <option value="">Select destination</option>
              {sorted.map((v) => <option key={v.slug} value={v.slug}>{v.country}</option>)}
            </select>
          </span>
        </label>
        <label className="flex min-h-[60px] items-center gap-3 rounded-2xl border border-line px-4 focus-within:border-red">
          <CalendarDays size={18} className="shrink-0 text-red" aria-hidden />
          <span className="flex w-full flex-col">
            <span className="text-[11px] text-muted">Travelling in</span>
            <select value={month} onChange={(e) => setMonth(e.target.value)} className="w-full cursor-pointer bg-transparent text-[15px] font-medium text-ink outline-none">
              <option value="">Any month</option>
              {months.map((m) => <option key={m}>{m}</option>)}
            </select>
          </span>
        </label>
        <button type="submit" className="btn btn-dark !min-h-[60px] !rounded-2xl !px-6"><Search size={17} aria-hidden />Show requirements</button>
      </div>
    </form>
  );
}
