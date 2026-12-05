"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { enquiryHref } from "@/config/site";

/** Enquiry button that carries over the travel month picked in the visa search, if any. */
export function VisaEnquire({ about, label = "Start my application" }: { about: string; label?: string }) {
  const [subject, setSubject] = useState(about);
  useEffect(() => {
    const m = new URLSearchParams(window.location.search).get("month");
    if (m && /^[A-Za-z]{3,9}( \d{4})?$/.test(m)) setSubject(`${about}, travelling in ${m}`);
  }, [about]);
  return <Link href={enquiryHref(subject)} className="btn btn-yellow">{label} <ArrowRight size={16} aria-hidden /></Link>;
}
