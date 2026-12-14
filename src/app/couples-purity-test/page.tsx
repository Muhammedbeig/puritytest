import Link from "next/link";
import { PAGES } from "@/data/site";
import { COUPLES_QUIZ } from "@/data/quizzes/variants";
import { pageMeta } from "@/lib/meta";
import { PurityQuiz } from "@/components/quiz/PurityQuiz";
import { Article, Breadcrumbs, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, quizAppLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

const page = PAGES.couples;
export const metadata = pageMeta(page, { ogTitle: "Couples Purity Test", ogSub: "50 relationship milestones to take together" });

const faqs: Faq[] = [
  { q: "What is the couples purity test?", a: <p>It is a 50-question checklist of relationship milestones, from your first date to moving in together. You take it as a couple, and a lower score means you have shared more milestones.</p> },
  { q: "Should we take it together or separately?", a: <p>Both work. Taking it together on one phone is a great conversation starter. Taking it separately and comparing with a private link shows whether you remember things the same way.</p> },
  { q: "Is the couples purity test explicit?", a: <p>No. It focuses on emotional, practical, and adventurous milestones such as meeting the parents, traveling, and adopting a pet. It is fine to take in public.</p> },
  { q: "What is a good couples purity score?", a: <p>Any score is fine. New couples score high because most milestones are ahead of them. Long-term partners and married couples usually score much lower.</p> },
  { q: "How is the couples test scored?", a: <p>Each of the 50 items is worth two points. Start at 100 and subtract two for every milestone you have shared.</p> },
];

export default function CouplesTestPage() {
  return (
    <main id="main" className="flex-1 flex flex-col">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Couples Test", path: page.path }]} />
      <Masthead
        eyebrow="50 Milestones · Take It Together"
        eyebrowShort="50 Milestones"
        title="Couples Purity Test"
        intro="How far has your relationship come? Check every milestone you have shared, from the first date to the big moves."
        jump={{ href: "#score-actions", label: "Jump to Calculate", short: "Calculate" }}
      />
      <PurityQuiz config={COUPLES_QUIZ} />

      <Article className="border-t border-light-outline-variant">
        <h2>A purity test about your relationship, not your past</h2>
        <p>
          The classic Rice Purity Test is about you as an individual, and comparing it with a partner can feel more like an
          interrogation than a game. The Couples Purity Test flips the idea. Instead of your history before you met, it tracks
          what you have built together: inside jokes, families, trips, arguments survived, and the big decisions.
        </p>
        <p>
          The 50 questions are grouped into four stages. <strong>Early Days</strong> is the honeymoon phase.{" "}
          <strong>Real Life</strong> covers meeting families, sharing passwords, and taking care of each other when sick.{" "}
          <strong>Adventures</strong> is road trips, costumes, and sunrises. <strong>Big Milestones</strong> is moving in,
          signing leases, and talking about forever.
        </p>

        <h2>How to play it as a couple</h2>
        <ol>
          <li>Each of you takes the test on your own phone without peeking.</li>
          <li>On the results screen, one partner sends a compare link.</li>
          <li>The other opens it to see both scores side by side, including each stage.</li>
          <li>Talk about any milestone you answered differently. That is where the fun is.</li>
        </ol>
        <p>
          Couples who remember things differently are not doing anything wrong. One of you might count a weekend trip as a road
          trip while the other does not. Those little disagreements are the best part.
        </p>

        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} />

        <h2>Reading your couples score</h2>
        <p>
          A score in the 90s means you are just getting started. The 70s and 80s usually mean things are getting serious. In the
          middle you are a solid team that has been through real life together, and scores under 30 belong to couples who have
          checked off nearly every big milestone. Your archetype, from Honeymoon Phase to Power Couple, shows which stage defines
          you most.
        </p>
        <p>
          Curious how your individual scores compare too? Each of you can <Link href="/">take the classic Rice Purity Test</Link>{" "}
          and use the <Link href="/compare/">compare tool</Link>, which shares totals only.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          cards={[
            { href: "/compare/", title: "Compare with your partner", desc: "Side-by-side scores with a private link.", icon: "group" },
            { href: "/", title: "Classic Rice Purity Test", desc: "The original 100 questions.", icon: "check_circle" },
            { href: "/clean-rice-purity-test/", title: "Clean edition", desc: "A PG-13 version for friends and family.", icon: "shield" },
            { href: "/score-meaning/", title: "Score meaning", desc: "How purity scores work.", icon: "bar_chart" },
          ]}
        />
      </Article>
      <JsonLd data={quizAppLd({ path: page.path, name: "Couples Purity Test", description: page.description })} />
    </main>
  );
}
