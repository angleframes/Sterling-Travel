"use client";

import { useState } from "react";
import { Loader2, Send } from "lucide-react";
import { newsletterEndpoint, postForm } from "@/lib/forms";

type State = { status: "idle" | "sending" | "ok" | "error"; message?: string };

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>({ status: "idle" });
  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setState({ status: "error", message: "Please enter a valid email address." });
      return;
    }
    setState({ status: "sending" });
    const result = await postForm(newsletterEndpoint, { email });
    if (result === "sent") {
      setState({ status: "ok", message: "You're on the list. Thank you!" });
      setEmail("");
    } else if (result === "not_configured") {
      setState({ status: "error", message: "Newsletter signup isn't available yet, so you have not been subscribed." });
    } else {
      setState({ status: "error", message: "We couldn't complete your signup. Please try again later." });
    }
  };
  return (
    <form onSubmit={submit} noValidate>
      <div className="flex overflow-hidden rounded-xl border border-line bg-white focus-within:border-red">
        <label htmlFor="newsletter-email" className="sr-only">Your email address</label>
        <input id="newsletter-email" type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" className="min-h-12 w-full min-w-0 px-4 text-sm outline-none" />
        <button type="submit" disabled={state.status === "sending"} aria-label="Subscribe" className="grid w-12 shrink-0 cursor-pointer place-items-center bg-yellow text-black transition hover:bg-yellow-dark">
          {state.status === "sending" ? <Loader2 size={18} className="animate-spin" /> : <Send size={18} />}
        </button>
      </div>
      <p role="status" className={`mt-1.5 min-h-4 text-xs ${state.status === "error" ? "text-red-dark" : "text-ink-soft"}`}>{state.message}</p>
    </form>
  );
}
