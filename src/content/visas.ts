import { media } from "./media";
import type { Faq, UaeVisa, Visa } from "./types";

/**
 * SAMPLE VISA CONTENT. Requirements change often. Have your visa team review
 * this before launch. The site positions itself as assistance, not an authority.
 */
const schengen = (country: string, flag: string, image = media.passportStamps, summary?: string): Visa => ({
  slug: `${country.toLowerCase().replace(/\s+/g, "-")}-visa`,
  country,
  flag,
  region: "Europe",
  category: "Schengen Visa",
  image,
  summary: summary ?? `Planning a trip to ${country}? We help UAE residents prepare a short-stay Schengen application and find an appointment.`,
  types: ["Tourist visit", "Family or friend visit", "Business visit"],
  extraDocs: ["Travel insurance meeting Schengen requirements", "Day-by-day travel plan"],
});

export const visas: Visa[] = [
  {
    slug: "usa-visa", country: "USA", flag: "us", region: "America", category: "Visitor Visa", image: media.usa,
    summary: "Support with the online DS-160 form, appointment scheduling and interview preparation for B1/B2 visitor visas.",
    types: ["B1 business visitor", "B2 tourist visitor", "Combined B1/B2"],
    extraDocs: ["Confirmation of the DS-160 form", "Supporting evidence of ties to your home country"],
  },
  {
    slug: "uk-visa", country: "UK", flag: "gb", region: "Europe", category: "Standard Visitor", image: media.london,
    summary: "Help preparing your UK Standard Visitor application, supporting documents and biometrics appointment.",
    types: ["Tourism", "Family visit", "Business visit"],
    extraDocs: ["Evidence of your funds and employment", "Accommodation and travel plans"],
  },
  {
    slug: "canada-visa", country: "Canada", flag: "ca", region: "America", category: "Visitor Visa", image: media.toronto,
    summary: "Guidance on your online visitor visa application, document checklist and biometrics.",
    types: ["Tourist visit", "Family visit", "Business visit"],
    extraDocs: ["Purpose-of-travel letter", "Proof of financial support"],
  },
  {
    slug: "australia-visa", country: "Australia", flag: "au", region: "Oceania", category: "Visitor Visa", image: media.australia,
    summary: "Help preparing a Visitor (subclass 600) application with the right supporting evidence.",
    types: ["Tourist stream", "Sponsored family stream", "Business visitor stream"],
    extraDocs: ["Evidence of funds", "Employment or study evidence"],
  },
  schengen("Schengen Area", "eu", media.italy, "One short-stay visa covering much of Europe. We help you choose the correct country to apply through and prepare your file."),
  {
    slug: "new-zealand-visa", country: "New Zealand", flag: "nz", region: "Oceania", category: "Visitor Visa", image: media.cameraPassport,
    summary: "Support with the online New Zealand Visitor Visa application and documents.",
    types: ["Tourist visit", "Family visit"],
    extraDocs: ["Evidence of funds", "Onward travel booking"],
  },
  {
    slug: "japan-visa", country: "Japan", flag: "jp", region: "Asia", category: "Tourist Visa", image: media.japan2,
    summary: "Help with the document set and itinerary format that Japanese visa applications typically ask for.",
    types: ["Single-entry tourist"],
    extraDocs: ["Day-by-day itinerary", "Bank statements"],
  },
  {
    slug: "india-visa", country: "India", flag: "in", region: "Asia", category: "Tourist Visa", image: media.passport,
    summary: "Guidance on Indian e-visa eligibility and on regular tourist visa routes.",
    types: ["e-Tourist visa", "Regular tourist visa"],
  },
  {
    slug: "singapore-visa", country: "Singapore", flag: "sg", region: "Asia", category: "Tourist Visa", image: media.singapore2,
    summary: "Help with your Singapore entry visa application, including what your nationality requires.",
    types: ["Tourist visit"],
  },
  {
    slug: "south-africa-visa", country: "South Africa", flag: "za", region: "Africa", category: "Visitor Visa", image: media.cameraPassport,
    summary: "Support preparing your South Africa visitor visa application and booking your submission.",
    types: ["Tourist visit", "Family visit"],
  },
  schengen("France", "fr", media.paris),
  schengen("Germany", "de"),
  schengen("Italy", "it", media.italy2),
  schengen("Spain", "es"),
  schengen("Netherlands", "nl"),
  schengen("Greece", "gr"),
  schengen("Switzerland", "ch", media.switzerland2),
  schengen("Czech Republic", "cz"),
  schengen("Hungary", "hu"),
  schengen("Denmark", "dk"),
  schengen("Belgium", "be"),
  schengen("Croatia", "hr"),
];

export const visaBySlug = (slug: string) => visas.find((v) => v.slug === slug);
export const featuredVisaSlugs = ["usa-visa", "uk-visa", "canada-visa", "australia-visa", "schengen-area-visa", "japan-visa", "france-visa", "italy-visa"];

export const commonDocuments = [
  "Passport with sufficient validity and blank pages",
  "Recent passport-size photographs to the required specification",
  "UAE residence visa copy, if applying as a UAE resident",
  "Recent bank statements",
  "Employment letter, business licence or study proof",
  "Flight and accommodation plans",
];

export const visaProcess = [
  { title: "Tell us your plan", text: "Share your nationality, residence, travel dates and purpose of travel." },
  { title: "Get your checklist", text: "We explain the likely route, fees and documents for your situation." },
  { title: "Prepare the application", text: "We review your forms and documents before submission." },
  { title: "Attend and wait", text: "You attend any appointment or biometrics, then the authority makes its decision." },
];

export const visaFaqs: Faq[] = [
  { q: "Can you guarantee my visa?", a: "No. Decisions are made only by the relevant embassy or immigration authority. We help you submit a complete, well-prepared application." },
  { q: "How long does it take?", a: "It varies by country, season and appointment availability. We give you the latest guidance when you enquire, so apply as early as you can." },
  { q: "What are the fees?", a: "You pay the official government fee plus our service charge, if any. We confirm both in writing before starting." },
];

export const uaeVisas: UaeVisa[] = [
  {
    slug: "transit-visa", name: "Transit Visa", short: "For short stopovers in the UAE.", icon: "plane",
    summary: "A stopover gives you time to see the UAE between flights. We explain whether you need a transit visa and what is available for your route.",
    bestFor: ["Long layovers", "Connecting flights", "Short stopovers"],
    points: [
      { title: "Check your route", text: "Eligibility can depend on your nationality, airline and onward ticket." },
      { title: "Have your tickets ready", text: "A confirmed onward booking is usually needed." },
    ],
    faqs: [{ q: "Do I always need a transit visa?", a: "Not always. It depends on your nationality and connection. Share your itinerary and we will check." }],
  },
  {
    slug: "tourist-visa", name: "Tourist Visa", short: "Single-entry options for your UAE visit.", icon: "stamp",
    summary: "A short-term visa for holidays and family visits. We help you choose a suitable duration and prepare your details.",
    bestFor: ["Holidays", "Family visits", "Short stays"],
    points: [
      { title: "Choose your stay", text: "Common options are around 30 or 60 days, subject to current rules." },
      { title: "Send your documents", text: "Usually a passport copy and a photo, with more for some nationalities." },
    ],
    faqs: [{ q: "When should I apply?", a: "Allow time before you travel, as processing varies. We can advise you based on your dates." }],
  },
  {
    slug: "multi-entry-visa", name: "Multi-Entry Visa", short: "For repeat trips in and out of the UAE.", icon: "repeat",
    summary: "If you travel to the UAE repeatedly, a multiple-entry visa can be simpler than applying each time. Availability depends on your circumstances.",
    bestFor: ["Frequent visitors", "Business travellers", "Regular family visits"],
    points: [
      { title: "Check the rules", text: "Validity, stay per visit and eligibility all vary." },
      { title: "Plan your trips", text: "Share your likely travel pattern so that we can compare options." },
    ],
    faqs: [{ q: "Is this right for one long stay?", a: "Usually not. A single-entry visa may fit better. We can help you compare them." }],
  },
  {
    slug: "visa-change", name: "Visa Change", short: "Change your status with guided support.", icon: "refresh",
    summary: "Need to renew your visit status? We explain the routes available, including inside-country options or an exit and re-entry trip.",
    bestFor: ["Visitors extending their time", "Job seekers", "Family visitors"],
    points: [
      { title: "Watch your expiry date", text: "Contact us well before your visa expires to avoid overstay fines." },
      { title: "Compare your routes", text: "We explain the cost and timing of each route that applies to you." },
    ],
    faqs: [{ q: "What if my visa has already expired?", a: "Contact us straight away. Overstay fines may apply, and your options depend on your situation." }],
  },
  {
    slug: "visa-extension", name: "Visa Extension", short: "Extend an eligible visit inside the UAE.", icon: "calendar",
    summary: "Some visit visas can be extended from within the UAE. We check your eligibility and help you apply on time.",
    bestFor: ["Longer holidays", "Extended family visits"],
    points: [
      { title: "Check your eligibility", text: "It depends on the visa type you hold and current rules." },
      { title: "Apply before expiry", text: "We suggest starting at least a week or two before your visa ends." },
    ],
    faqs: [{ q: "How many times can I extend?", a: "That depends on your visa type and current regulations. We will confirm for your case." }],
  },
];

export const uaeVisaBySlug = (slug: string) => uaeVisas.find((v) => v.slug === slug);
