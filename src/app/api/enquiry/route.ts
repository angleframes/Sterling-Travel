import { NextResponse } from "next/server";
import { deliver, rateLimited } from "@/lib/enquiry";

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(`enq:${ip}`)) {
    return NextResponse.json({ code: "rate_limited", message: "Too many attempts, so your enquiry was not sent. Please wait a minute and try again." }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ code: "bad_request", message: "That request could not be read, so your enquiry was not sent." }, { status: 400 });
  }

  // The honeypot was filled in, so this is a bot. Respond as usual, but do not deliver.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const data = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 30),
    subject: clean(body.subject, 200),
    travelDate: clean(body.travelDate, 20),
    travellers: clean(body.travellers, 80),
    message: clean(body.message, 4000),
  };

  const errors: Record<string, string> = {};
  if (data.name.length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.email = "Please enter a valid email address.";
  if (data.phone && !/^[+\d][\d\s()-]{6,19}$/.test(data.phone)) errors.phone = "Please enter a valid phone number, or leave this blank.";
  if (data.message.length < 10) errors.message = "Please tell us a little more (at least 10 characters).";
  if (Object.keys(errors).length) return NextResponse.json({ code: "invalid", errors }, { status: 422 });

  const result = await deliver(data);
  if (result === "sent") return NextResponse.json({ ok: true });
  if (result === "not_configured") {
    return NextResponse.json({ code: "not_configured", message: "Online enquiries are not connected yet." }, { status: 503 });
  }
  return NextResponse.json({ code: "delivery_failed", message: "We couldn't deliver your enquiry, so it was not sent." }, { status: 502 });
}
