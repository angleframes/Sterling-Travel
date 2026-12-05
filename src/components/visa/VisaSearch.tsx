"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import { CalendarDays, Globe2, Search } from "lucide-react";
import type { Visa } from "@/content/types";
import { Flag } from "@/components/ui/primitives";
import { Select } from "@/components/ui/Select";

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** The next twelve months, starting with this one: "December 2026", "January 2027"... */
function nextMonths() {
  const now = new Date();
  return Array.from({ length: 12 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() + i, 1);
    const label = `${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
    return { value: label, label, hint: i === 0 ? "This month" : i === 1 ? "Next month" : undefined };
  });
}

/** Country + month picker. The month is passed to the enquiry so our team can check appointment timing. */
export function VisaSearch({ items }: { items: Visa[] }) {
  const router = useRouter();
  const [slug, setSlug] = useState("");
  const [month, setMonth] = useState("");
  const [missing, setMissing] = useState(false);
  const countries = useMemo(
    () => [...items].sort((a, b) => a.country.localeCompare(b.country)).map((v) => ({ value: v.slug, label: v.country, icon: <Flag code={v.flag} name="" className="h-3.5 w-5 shrink-0 rounded-[2px] object-cover shadow-sm" /> })),
    [items],
  );
  const months = useMemo(() => [{ value: "", label: "Any month" }, ...nextMonths()], []);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!slug) { setMissing(true); return; }
        router.push(`/visa/${slug}${month ? `?month=${encodeURIComponent(month)}` : ""}`);
      }}
      className="rounded-3xl bg-white p-5 text-left shadow-lift md:p-6"
    >
      <h2 className="text-xl md:text-2xl">Find your visa</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-[1.4fr_1fr_auto]">
        <div>
          <Select
            variant="box"
            label="Where are you going?"
            caption="Where are you going?"
            placeholder="Select destination"
            icon={<Globe2 size={18} aria-hidden />}
            searchable
            searchPlaceholder="Search country"
            required
            value={slug}
            onChange={(v) => { setSlug(v); setMissing(false); }}
            options={countries}
          />
          {missing && <p role="alert" className="mt-1.5 text-xs font-medium text-red-dark">Please pick a destination first.</p>}
        </div>
        <Select variant="box" label="Travelling in" caption="Travelling in" icon={<CalendarDays size={18} aria-hidden />} value={month} onChange={setMonth} options={months} />
        <button type="submit" className="btn btn-dark !min-h-[60px] !rounded-2xl !px-6"><Search size={17} aria-hidden />Show requirements</button>
      </div>
    </form>
  );
}
