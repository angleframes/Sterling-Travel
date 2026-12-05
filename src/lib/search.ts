import { destinations } from "@/content/destinations";
import { articles } from "@/content/experiences";
import { packages } from "@/content/packages";
import { visas } from "@/content/visas";
import { services } from "@/content/services";

export type SearchItem = { type: string; title: string; text: string; href: string; image: string; keywords: string };

export const searchIndex: SearchItem[] = [
  ...destinations.map((d) => ({ type: "Destination", title: d.name, text: d.tagline, href: `/destinations/${d.slug}`, image: d.image, keywords: `${d.region} tour holiday` })),
  ...packages.map((p) => ({ type: p.kind === "special" ? "Special Tour" : "Tour", title: p.title, text: p.summary, href: `/tours/${p.slug}`, image: p.image, keywords: `${p.destination} package holiday tours europe` })),
  ...visas.map((v) => ({ type: "Visa", title: `${v.country} Visa`, text: v.summary, href: `/visa/${v.slug}`, image: v.image, keywords: `${v.category} ${v.region} visas ${v.why}` })),
  ...services.map((x) => ({ type: "Service", title: x.name, text: x.short, href: `/services/${x.slug}`, image: x.image, keywords: "service booking" })),
  ...articles.map((a) => ({ type: "Guide", title: a.title, text: a.excerpt, href: `/blog/${a.slug}`, image: a.image, keywords: "guide tips blog" })),
];

/** Every word must match somewhere. Title matches rank higher. */
export function runSearch(query: string): SearchItem[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  return searchIndex
    .map((item) => {
      const title = item.title.toLowerCase();
      const hay = `${title} ${item.type} ${item.text} ${item.keywords}`.toLowerCase();
      if (!words.every((w) => hay.includes(w))) return null;
      return { item, score: words.filter((w) => title.includes(w)).length };
    })
    .filter((x) => x !== null)
    .sort((a, b) => b.score - a.score)
    .map((x) => x.item);
}
