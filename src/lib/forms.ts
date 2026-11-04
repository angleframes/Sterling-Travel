/**
 * The site is static, so forms post to an external service (for example Formspree).
 * With no endpoint set, forms say plainly that nothing was sent.
 */
export type SendResult = "sent" | "not_configured" | "failed";

export const enquiryEndpoint = process.env.NEXT_PUBLIC_ENQUIRY_ENDPOINT || "";
export const newsletterEndpoint = process.env.NEXT_PUBLIC_NEWSLETTER_ENDPOINT || "";

export async function postForm(endpoint: string, data: Record<string, string>): Promise<SendResult> {
  if (!endpoint) return "not_configured";
  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(15_000),
    });
    return res.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
