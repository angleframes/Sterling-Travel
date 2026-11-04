/**
 * Enquiry delivery: a webhook (ENQUIRY_WEBHOOK_URL) and/or email via Resend.
 * With neither configured, deliver() reports "not_configured". The site then says so plainly and
 * never shows a false success message.
 */
export type Enquiry = {
  name: string; email: string; phone?: string; subject?: string; travelDate?: string; travellers?: string; message: string;
};

export type DeliveryResult = "sent" | "not_configured" | "failed";

export async function deliver(e: Enquiry): Promise<DeliveryResult> {
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  const hasEmail = Boolean(resendKey && to && from);
  if (!webhook && !hasEmail) return "not_configured";

  const attempts: Promise<Response>[] = [];
  if (webhook) {
    attempts.push(fetch(webhook, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...e, receivedAt: new Date().toISOString() }), signal: AbortSignal.timeout(10_000) }));
  }
  if (hasEmail) {
    const lines = [`Name: ${e.name}`, `Email: ${e.email}`, `Phone: ${e.phone || "-"}`, `About: ${e.subject || "-"}`, `Travel date: ${e.travelDate || "-"}`, `Travellers: ${e.travellers || "-"}`, "", e.message];
    attempts.push(fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to, reply_to: e.email, subject: `Website enquiry: ${e.subject || e.name}`, text: lines.join("\n") }),
      signal: AbortSignal.timeout(10_000),
    }));
  }

  const results = await Promise.allSettled(attempts);
  // Success means at least one channel actually accepted the enquiry.
  return results.some((r) => r.status === "fulfilled" && r.value.ok) ? "sent" : "failed";
}

/** Simple per-process rate limit. Use your proxy's limiter if you run several instances. */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 8, windowMs = 60_000) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}
