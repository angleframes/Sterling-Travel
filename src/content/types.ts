export type Faq = { q: string; a: string };
export type Region = "Asia" | "Europe" | "Africa" | "Middle East" | "America" | "Oceania";

export type Destination = {
  slug: string;
  name: string;
  region: Exclude<Region, "Middle East">;
  tagline: string;
  overview: string;
  flightTime: string;
  bestTime: string;
  stay: string;
  image: string;
  image2: string;
  things: { title: string; text: string }[];
  food: string[];
  faqs?: Faq[];
};

export type ItineraryDay = { title: string; text: string };

export type TourPackage = {
  slug: string;
  title: string;
  destination: string;
  /** Destination slug, used to link back. */
  destinationSlug: string;
  days: number;
  nights: number;
  /** Sample starting price in INR. Replace with real prices. */
  price: number;
  departure: string;
  kind: "group" | "special";
  badge?: string;
  summary: string;
  image: string;
  itinerary: ItineraryDay[];
  inclusions?: string[];
  exclusions?: string[];
  faqs?: Faq[];
};

export type VisaRegion = "Asia" | "Middle East" | "Europe" | "Schengen" | "Africa" | "Americas" | "Oceania";

export type Visa = {
  slug: string;
  country: string;
  flag: string;
  region: VisaRegion;
  schengen?: boolean;
  category: string;
  image: string;
  /** One line on why people go. */
  why: string;
  summary: string;
  types: string[];
  extraDocs?: string[];
  /** Indian citizens need no visa: the page explains entry rules instead. */
  noVisa?: boolean;
  /** Show a reminder to check the Government of India's travel advisory. */
  advisory?: boolean;
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  image: string;
  intro: string;
  offers: { title: string; text: string }[];
  steps: { title: string; text: string }[];
  faqs: Faq[];
  cta: { label: string; href: string };
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  readMins: number;
  sections: { heading: string; text: string }[];
};
