import { destinationBySlug } from "./destinations";
import { media } from "./media";

/**
 * Holiday taxonomy from the site plan. A place links to its destination guide when
 * one exists in destinations.ts, otherwise to a pre-filled enquiry.
 * Add a destination guide later and the link switches over automatically.
 */
export type HolidayPlace = { name: string; href: string; hasGuide: boolean };

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
/** Names in the plan that map to a differently named guide. */
const alias: Record<string, string> = { "Bali/Indonesia": "bali" };

export function place(name: string): HolidayPlace {
  const slug = alias[name] ?? slugify(name);
  const d = destinationBySlug(slug);
  return d
    ? { name, href: `/destinations/${d.slug}`, hasGuide: true }
    : { name, href: `/enquiry?about=${encodeURIComponent(`${name} holiday`)}`, hasGuide: false };
}

const list = (names: string[]) => names.map(place);

export const internationalRegions = [
  { name: "Asia", image: media.thailand2, places: list(["Thailand", "Malaysia", "Singapore", "Vietnam", "Cambodia", "Laos", "Philippines", "Bali/Indonesia", "Japan", "South Korea", "China", "Hong Kong", "Macau", "Taiwan", "Mongolia", "Sri Lanka", "Nepal", "Bhutan", "Maldives"]) },
  { name: "Central Asia & Caucasus", image: media.georgia2, places: list(["Kazakhstan", "Uzbekistan", "Kyrgyzstan", "Turkmenistan", "Georgia", "Armenia", "Azerbaijan"]) },
  { name: "Middle East", image: media.burjAlArab, places: list(["Dubai/UAE", "Oman", "Qatar", "Saudi Arabia", "Jordan", "Iran", "Israel", "Socotra"]) },
  { name: "Europe", image: media.switzerland, places: list(["Switzerland", "France", "Italy", "Germany", "Austria", "Netherlands", "Belgium", "UK", "Scotland", "Ireland", "Spain", "Portugal", "Greece", "Turkey", "Russia", "Finland", "Norway", "Sweden", "Denmark", "Czech Republic", "Hungary", "Serbia", "Bosnia", "Albania", "Macedonia"]) },
  { name: "Africa", image: media.egypt2, places: list(["Egypt", "Kenya", "Tanzania", "Zanzibar", "South Africa", "Morocco", "Tunisia", "Uganda", "Mauritius", "Seychelles"]) },
  { name: "Americas & Oceania", image: media.australia2, places: list(["USA", "Canada", "Argentina", "Australia", "New Zealand"]) },
];

export const domestic = list(["Kerala", "Kashmir", "Ladakh", "Himachal", "Uttarakhand", "Rajasthan", "Delhi-Agra-Jaipur", "Goa", "Andaman", "Lakshadweep", "Northeast", "Sikkim", "Darjeeling", "Karnataka", "Tamil Nadu", "Pondicherry", "Hyderabad", "Maharashtra", "Gujarat", "Madhya Pradesh", "Varanasi"]);

/** India photos come from Unsplash too (see media.ts). */
export const domesticFeatured = [
  { name: "Kerala", text: "Backwaters, tea hills and our own home turf", image: media.kerala },
  { name: "Kashmir", text: "Shikaras, meadows and snow", image: media.kashmir },
  { name: "Ladakh", text: "High passes and blue lakes", image: media.ladakh },
  { name: "Rajasthan", text: "Forts, palaces and desert camps", image: media.rajasthan },
  { name: "Andaman", text: "Clear water and quiet beaches", image: media.andaman },
  { name: "Himachal", text: "Pine valleys, rivers and snow", image: media.himachal },
].map((d) => ({ ...d, ...place(d.name) }));

export const tourTypes = ["Honeymoon", "Family", "Group", "Fixed Departure", "Luxury", "Customised", "Corporate", "MICE", "Trade Fair", "Cruise", "Experiential", "Adventure", "Weekend", "Student", "Medical & Ayurveda"].map((t) => ({
  name: t,
  href: t === "Group" || t === "Fixed Departure" ? "/tours" : `/enquiry?about=${encodeURIComponent(`${t} holiday`)}`,
}));

export const pilgrimages = ["Umrah", "Holy Land", "Christian", "Hindu"].map((t) => ({ name: t, href: `/enquiry?about=${encodeURIComponent(`${t} pilgrimage`)}` }));

export const offers = ["Onam", "Eid", "Summer", "Vacation", "Christmas", "New Year"].map((t) => ({ name: t, href: "/special-tours" }));

/** Kerala tour packages for visitors coming to India. */
export const keralaForVisitors = { name: "Kerala Tour Packages", text: "For friends and family visiting from abroad: houseboats, Munnar, Thekkady and Kovalam.", href: "/enquiry?about=Kerala%20tour%20package", image: media.kerala };
