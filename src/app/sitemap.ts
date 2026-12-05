import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { destinations } from "@/content/destinations";
import { articles } from "@/content/experiences";
import { packages } from "@/content/packages";
import { visas } from "@/content/visas";
import { services } from "@/content/services";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "", "/about", "/contact", "/enquiry", "/tours", "/special-tours", "/destinations", "/holidays", "/visa", "/services", "/blog", "/terms", "/privacy", "/legal",
    ...destinations.map((d) => `/destinations/${d.slug}`),
    ...packages.map((p) => `/tours/${p.slug}`),
    ...visas.map((v) => `/visa/${v.slug}`),
    ...services.map((x) => `/services/${x.slug}`),
    ...articles.map((a) => `/blog/${a.slug}`),
  ];
  return paths.map((p) => ({ url: `${site.url}${p}/` }));
}
