import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { articleBySlug, articles } from "@/content/experiences";
import { CtaBand } from "@/components/detail/blocks";
import { PageHero } from "@/components/ui/primitives";

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = articleBySlug((await params).slug);
  if (!a) return {};
  return { title: a.title, description: a.excerpt, openGraph: { images: [a.image] } };
}

export default async function ArticlePage({ params }: Props) {
  const a = articleBySlug((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHero eyebrow={`${a.readMins} min read`} title={a.title} text={a.excerpt} image={a.image} crumbs={[{ label: "Travel Guides", href: "/blog" }, { label: a.title }]} />
      <article className="wrap max-w-[760px]! py-10">
        <div className="prose-s text-[17px]">
          {a.sections.map((s) => <section key={s.heading}><h2>{s.heading}</h2><p>{s.text}</p></section>)}
        </div>
      </article>
      <CtaBand title="Want Help" accent="Planning?" text="Ask our team about your next trip." about={a.title} />
    </>
  );
}
