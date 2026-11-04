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
if (!env("NEXT_PUBLIC_ENQUIRY_ENDPOINT")) problems.push("Enquiry delivery is not configured, so forms cannot send (NEXT_PUBLIC_ENQUIRY_ENDPOINT).");
if (!env("NEXT_PUBLIC_NEWSLETTER_ENDPOINT")) problems.push("Newsletter delivery is not configured (NEXT_PUBLIC_NEWSLETTER_ENDPOINT).");
if (/showSampleNotices:\s*true/.test(site)) problems.push("Sample notices are still on: replace sample prices and reviews, then set site.showSampleNotices to false.");
if (/address:\s*null/.test(site)) problems.push("Office address is not set in src/config/site.ts.");

if (problems.length) {
  console.error(`Not ready to launch. ${problems.length} item(s) to finish:\n`);
  for (const p of problems) console.error(`  - ${p}`);
  process.exit(1);
}
console.log("Launch check passed.");
