import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CAMPUSES, getCampus } from "@/data/quizzes/campus";
import { SITE } from "@/data/site";
import { ogImageUrl } from "@/lib/meta";
import { PurityQuiz } from "@/components/quiz/PurityQuiz";
import { Article, Breadcrumbs, FaqList, LinkCards, Masthead } from "@/components/Content";
import { JsonLd, quizAppLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

export function generateStaticParams() {
  return CAMPUSES.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/college/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const c = getCampus(slug);
  if (!c) return {};
  const path = `/college/${c.slug}/`;
  const image = ogImageUrl(`${c.short} Purity Test`, `100 ${c.school} campus questions`);
  return {
    title: c.title,
    description: c.description,
    alternates: { canonical: path },
    openGraph: { title: c.title, description: c.description, url: path, siteName: SITE.name, type: "website", images: [{ url: image, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title: c.title, description: c.description, images: [image] },
  };
}

export default async function CampusPage({ params }: PageProps<"/college/[slug]">) {
  const { slug } = await params;
  const c = getCampus(slug);
  if (!c) notFound();
  const path = `/college/${c.slug}/`;
  const others = CAMPUSES.filter((o) => o.slug !== c.slug);

  return (
    <main id="main" className="flex-1 flex flex-col">
      <Breadcrumbs
        items={[
          { name: "Rice Purity Test", path: "/" },
          { name: "College Tests", path: "/college-purity-tests/" },
          { name: `${c.short} Purity Test`, path },
        ]}
      />
      <Masthead
        eyebrow={`100 Questions · ${c.school}`}
        eyebrowShort="100 Campus Questions"
        title={`${c.short} Purity Test`}
        intro={c.lede}
        jump={{ href: "#score-actions", label: "Jump to Calculate", short: "Calculate" }}
      />
      <PurityQuiz config={c.quiz} />

      <Article className="border-t border-light-outline-variant">
        {c.sections.map((s, i) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            {s.p.map((p, j) => (
              <p key={j} className={j > 0 ? "mt-4" : "mt-2"}>
                {p}
              </p>
            ))}
            {i === 1 ? <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} /> : null}
          </section>
        ))}
        <p>
          Want the original too? <Link href="/">Take the classic 100-question rice purity test</Link> and compare your two scores,
          or send your {c.short} result to a roommate with the <Link href="/compare/">compare tool</Link>.
        </p>

        <FaqList faqs={c.faqs.map((f) => ({ q: f.q, a: <p>{f.a}</p> }))} title={`${c.short} Purity Test FAQ`} />

        <LinkCards
          title="Other campus editions"
          cards={[
            ...others.map((o) => ({ href: `/college/${o.slug}/`, title: `${o.short} Purity Test`, desc: o.school, icon: "school" })),
            { href: "/college-purity-tests/", title: "All college purity tests", desc: "How the campus editions compare.", icon: "auto_stories" },
          ]}
        />
      </Article>
      <JsonLd data={quizAppLd({ path, name: `${c.short} Purity Test`, description: c.description })} />
    </main>
  );
}
