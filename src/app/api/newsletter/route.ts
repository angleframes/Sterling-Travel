import { NextResponse } from "next/server";
import { rateLimited } from "@/lib/enquiry";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(`news:${ip}`)) return NextResponse.json({ message: "Too many attempts. Please try again in a minute." }, { status: 429 });

  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim().slice(0, 200) : "";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return NextResponse.json({ message: "Please enter a valid email address." }, { status: 422 });

  const url = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!url) return NextResponse.json({ message: "Newsletter signup isn't available yet, so you have not been subscribed." }, { status: 503 });

  try {
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }), signal: AbortSignal.timeout(10_000) });
    if (!res.ok) throw new Error(String(res.status));
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ message: "We couldn't complete your signup. Please try again later." }, { status: 502 });
  }
}
