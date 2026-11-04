"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { whatsappHref } from "@/config/site";
import { WhatsAppIcon } from "@/components/ui/icons";

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 500);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-center gap-3 md:bottom-7 md:right-7">
      {show && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="grid size-12 cursor-pointer place-items-center rounded-full bg-ink text-white shadow-lift transition hover:bg-red"
        >
          <ArrowUp size={20} />
        </button>
      )}
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        className="grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-lift transition hover:scale-105"
      >
        <WhatsAppIcon size={28} />
      </a>
    </div>
  );
}
