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
    "Sterling Travel & Tourism plans holidays, visas, flights, hotels and travel insurance for travellers from Kerala and across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",

  // PLACEHOLDERS: replace before launch. `npm run check:launch` fails until you do.
  phone: {
    display: process.env.NEXT_PUBLIC_PHONE_DISPLAY || "+91 80865 44403",
    tel: process.env.NEXT_PUBLIC_PHONE_TEL || "+918086544403",
  },
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP || "918086544403",
  email: process.env.NEXT_PUBLIC_EMAIL || "hello@example.com",

  /** Office details. Sections that use them stay hidden until they are filled in. */
  office: {
    address: null as string | null, // e.g. "1st Floor, Example Building, MG Road, Kochi, Kerala"
    mapsUrl: null as string | null, // a Google Maps share link
    hours: "Monday to Saturday, 9:30 am to 6:30 pm",
  },

  /** Social links. Leave null to hide an icon. */
  social: {
    facebook: null as string | null,
    instagram: null as string | null,
    twitter: null as string | null, // your X (Twitter) profile link
  },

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
    label: "Holidays",
    href: "/holidays",
    icon: "map",
    children: [
      { label: "All Holidays", href: "/holidays" },
      { label: "International", href: "/holidays#international" },
      { label: "Domestic (India)", href: "/holidays#domestic" },
      { label: "Group Tours", href: "/tours" },
      { label: "Seasonal Offers", href: "/special-tours" },
    ],
  },
  { label: "Visa", href: "/visa", icon: "stamp" },
  { label: "About Us", href: "/about", icon: "users" },
  {
    label: "Services",
    href: "/services",
    icon: "compass",
    children: [
      { label: "Visa Assistance", href: "/services/visa-assistance" },
      { label: "Holidays", href: "/services/holidays" },
      { label: "Flight Booking", href: "/services/flight-booking" },
      { label: "Hotel & Resort Booking", href: "/services/hotel-booking" },
      { label: "Document Attestation", href: "/services/document-attestation" },
      { label: "Travel Insurance", href: "/services/travel-insurance" },
    ],
  },
  { label: "Contact Us", href: "/contact", icon: "headset" },
  { label: "Blog", href: "/blog", icon: "book" },
];

/** Reasons to book. These are claims about your business: keep only what is true. */
export const reasons = [
  { title: "Clear Written Quotes", icon: "receipt" },
  { title: "Tailored Itineraries", icon: "route" },
  { title: "Visa Guidance", icon: "stamp" },
  { title: "Real People to Talk To", icon: "headset" },
  { title: "Simple Enquiry Process", icon: "shield" },
];

export const searchHints = ["Thailand", "Schengen visa", "Kashmir", "Dubai visa", "Bali honeymoon", "Europe group tour"];
