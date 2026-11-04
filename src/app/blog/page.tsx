import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { articles } from "@/content/experiences";
import { media } from "@/content/media";
import { PageHero, Photo, Reveal } from "@/components/ui/primitives";

export const metadata: Metadata = { title: "Travel Guides", description: "Practical tips for planning trips, visas and cruises from the UAE." };

export default function BlogPage() {
  return (
    <>
      <PageHero eyebrow="Travel Guides" title="Ideas &" accent="Practical Tips" text="Short, useful reads to help you plan your next trip." image={media.cameraPassport} crumbs={[{ label: "Travel Guides" }]} />
      <section className="section !pt-8">
        <div className="wrap grid gap-5 md:grid-cols-3">
          {articles.map((a, i) => (
            <Reveal key={a.slug} delay={i * 70} className="h-full">
              <Link href={`/blog/${a.slug}`} className="card lift zoom group flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden"><Photo src={a.image} alt="" sizes="(max-width: 768px) 100vw, 400px" /></div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="flex items-center gap-1 text-xs"><Clock size={13} aria-hidden />{a.readMins} min read</p>
                  <h2 className="mt-2 text-[22px] transition group-hover:text-red-dark">{a.title}</h2>
                  <p className="mt-2 flex-1 text-[15px] leading-relaxed">{a.excerpt}</p>
                  <span className="mt-4 flex items-center gap-1 font-display font-semibold text-red-dark">Read guide <ArrowRight size={15} aria-hidden /></span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
