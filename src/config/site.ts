/**
 * STERLING TRAVELS: business settings.
 * This is the one file to edit for contact details, hours and brand copy.
 * Contact values can also be set through environment variables (see .env.example).
 */
export const site = {
  name: "Sterling Travels",
  legalName: "Sterling Travel and Tourism",
  tagline: "Travel and Tourism",
  description:
    "Sterling Travels plans holidays, visas, UAE activities, cruises and Umrah journeys for travellers in the UAE.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",

  // PLACEHOLDERS: replace before launch. `npm run check:launch` fails until you do.
  phone: {
    display: process.env.NEXT_PUBLIC_PHONE_DISPLAY ?? "+971 00 000 0000",
    tel: process.env.NEXT_PUBLIC_PHONE_TEL ?? "+971000000000",
  },
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "971000000000",
  email: process.env.NEXT_PUBLIC_EMAIL ?? "hello@example.com",

  /** Office details. Sections that use them stay hidden until they are filled in. */
  office: {
    address: null as string | null, // e.g. "Office 000, Example Tower, Dubai, UAE"
    mapsUrl: null as string | null, // a Google Maps share link
    hours: "Mon to Sat, 9:00 AM to 6:00 PM",
  },

  /** Social links. Leave null to hide an icon. */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
  },

  currency: "AED",

  /**
   * While true, the site clearly labels sample prices and sample testimonials.
   * Set to false once real prices and consented reviews are in src/content.
   */
  showSampleNotices: true,
};

export const telHref = `tel:${site.phone.tel}`;
export const mailHref = `mailto:${site.email}`;

export function whatsappHref(message?: string) {
  const text =
    message ?? `Hello ${site.name}, I would like some help planning a trip.`;
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;
}

export function enquiryHref(about?: string) {
  return about ? `/enquiry?about=${encodeURIComponent(about)}` : "/enquiry";
}

export type NavLink = {
  label: string;
  href: string;
  icon: string;
  children?: { label: string; href: string }[];
};

export const nav: NavLink[] = [
  { label: "Home", href: "/", icon: "home" },
  {
    label: "Tours",
    href: "/tours",
    icon: "map",
    children: [
      { label: "All Tour Packages", href: "/tours" },
      { label: "Destinations", href: "/destinations" },
    ],
  },
  { label: "UAE Visa", href: "/uae-visas", icon: "stamp" },
  { label: "Global Visa", href: "/global-visas", icon: "globe" },
  { label: "Activities", href: "/activities", icon: "compass" },
  { label: "Cruise", href: "/cruises", icon: "ship" },
  {
    label: "Umrah",
    href: "/umrah",
    icon: "moon",
    children: [
      { label: "All Umrah Options", href: "/umrah" },
      { label: "Umrah by Air", href: "/umrah/by-air" },
      { label: "Umrah by Bus", href: "/umrah/by-bus" },
      { label: "Umrah Visa", href: "/umrah/visa" },
    ],
  },
  { label: "Special", href: "/special-tours", icon: "star" },
];

/** Reasons to book. These are claims about your business: keep only what is true. */
export const reasons = [
  { title: "Clear Written Quotes", icon: "receipt" },
  { title: "Tailored Itineraries", icon: "route" },
  { title: "Visa Guidance", icon: "stamp" },
  { title: "Real People to Talk To", icon: "headset" },
  { title: "Simple Enquiry Process", icon: "shield" },
];

export const searchHints = ["Destinations", "Tours", "Visas", "Activities", "Cruises", "Umrah"];
