import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { destinations } from "@/content/destinations";
import { activities, articles, cruises, umrahOptions } from "@/content/experiences";
import { packages } from "@/content/packages";
import { uaeVisas, visas } from "@/content/visas";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/contact", "/enquiry", "/tours", "/special-tours", "/destinations", "/global-visas", "/uae-visas", "/activities", "/cruises", "/umrah", "/blog", "/terms", "/privacy", "/legal",
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...packages.map((p) => `/tours/${p.slug}`),
    ...visas.map((v) => `/global-visas/${v.slug}`),
    ...uaeVisas.map((v) => `/uae-visas/${v.slug}`),
    ...activities.map((a) => `/activities/${a.slug}`),
    ...cruises.map((c) => `/cruises/${c.slug}`),
    ...umrahOptions.map((o) => `/umrah/${o.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}/` }));
}
