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
  /** Sample starting price in AED. Replace with real prices. */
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

export type Visa = {
  slug: string;
  country: string;
  flag: string;
  region: Region;
  category: string;
  image: string;
  summary: string;
  types: string[];
  extraDocs?: string[];
};

export type UaeVisa = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  summary: string;
  bestFor: string[];
  points: { title: string; text: string }[];
  faqs: Faq[];
};

export type Activity = {
  slug: string;
  name: string;
  emirate: "Dubai" | "Abu Dhabi" | "Sharjah" | "Ras Al Khaimah";
  category: "Desert Safari" | "On the Water" | "Adventure" | "Sightseeing" | "Dining";
  duration: string;
  price: number;
  wasPrice?: number;
  unit: "Person" | "Couple";
  badge: string;
  image: string;
  features: [string, string, string];
  summary: string;
  included: string[];
  notIncluded: string[];
  know: string[];
};

export type Cruise = {
  slug: string;
  name: string;
  region: "Arabian Gulf" | "Mediterranean" | "Northern Europe" | "Asia";
  nights: number;
  price: number;
  departs: string;
  ports: string[];
  image: string;
  summary: string;
  included: string[];
};

export type UmrahOption = {
  slug: "by-air" | "by-bus" | "visa";
  name: string;
  short: string;
  mode: string;
  image: string;
  summary: string;
  highlights: string[];
  rates?: { hotel: string; quad: number; triple: number; double: number }[];
  itinerary?: ItineraryDay[];
  included: string[];
  notIncluded: string[];
  faqs: Faq[];
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  readMins: number;
  sections: { heading: string; text: string }[];
};
