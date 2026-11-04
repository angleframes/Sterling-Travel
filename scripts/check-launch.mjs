// Fails until the sample and placeholder content has been replaced. Run: npm run check:launch
import { existsSync, readFileSync } from "node:fs";

const site = readFileSync("src/config/site.ts", "utf8");
const env = (k) => process.env[k] ?? (existsSync(".env.local") ? readFileSync(".env.local", "utf8").match(new RegExp(`^${k}=(.*)$`, "m"))?.[1]?.trim() : undefined);
const problems = [];

const phone = env("NEXT_PUBLIC_PHONE_TEL");
if (!phone || phone.includes("000000")) problems.push("Phone number is still a placeholder (NEXT_PUBLIC_PHONE_TEL).");
const wa = env("NEXT_PUBLIC_WHATSAPP");
if (!wa || wa.includes("000000")) problems.push("WhatsApp number is still a placeholder (NEXT_PUBLIC_WHATSAPP).");
const email = env("NEXT_PUBLIC_EMAIL");
if (!email || email.endsWith("example.com")) problems.push("Email is still a placeholder (NEXT_PUBLIC_EMAIL).");
const url = env("NEXT_PUBLIC_SITE_URL");
if (!url || url.includes("example.com") || url.includes("localhost")) problems.push("NEXT_PUBLIC_SITE_URL is not your real domain.");
if (!env("ENQUIRY_WEBHOOK_URL") && !(env("RESEND_API_KEY") && env("ENQUIRY_TO_EMAIL") && env("ENQUIRY_FROM_EMAIL"))) problems.push("Enquiry delivery is not configured, so forms cannot send.");
if (!env("NEWSLETTER_WEBHOOK_URL")) problems.push("Newsletter delivery is not configured (NEWSLETTER_WEBHOOK_URL).");
if (/showSampleNotices:\s*true/.test(site)) problems.push("Sample notices are still on: replace sample prices and reviews, then set site.showSampleNotices to false.");
if (/address:\s*null/.test(site)) problems.push("Office address is not set in src/config/site.ts.");

if (problems.length) {
  console.error(`Not ready to launch. ${problems.length} item(s) to finish:\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log("Launch check passed.");
