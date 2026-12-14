import Link from "next/link";
import { PAGES } from "@/data/site";
import { CLEAN_QUIZ } from "@/data/quizzes/variants";
import { pageMeta } from "@/lib/meta";
import { PurityQuiz } from "@/components/quiz/PurityQuiz";
import { Article, Breadcrumbs, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, quizAppLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

const page = PAGES.clean;
export const metadata = pageMeta(page, { ogTitle: "Clean Rice Purity Test", ogSub: "75 school-safe PG-13 questions" });

const faqs: Faq[] = [
  { q: "What is the clean Rice Purity Test?", a: <p>It is a PG-13 version of the classic checklist with 75 age-appropriate questions about crushes, friendships, screen time, rules, and adventures. There are no sexual or drug questions.</p> },
  { q: "Is the clean Rice Purity Test good for teens?", a: <p>Yes. It was written for teens, classrooms, youth groups, and family game nights. Nothing in it requires explaining adult topics.</p> },
  { q: "How is the clean version scored?", a: <p>Your score starts at 100 and drops evenly for each of the 75 items you check, so every item is worth about 1.3 points. The result is rounded to a whole number out of 100.</p> },
  { q: "Can I compare my clean score with friends?", a: <p>Yes. Use Compare With a Friend on the result screen to send a private link. Your friend sees totals only, never which boxes you ticked.</p> },
  { q: "Is this the same as the teen purity test?", a: <p>Yes. We merged the clean and teen versions into one test so it stays consistent and easy to share.</p> },
];

export default function CleanTestPage() {
  return (
    <main id="main" className="flex-1 flex flex-col">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Clean Test", path: page.path }]} />
      <Masthead
        eyebrow="75 Questions · PG-13 · School-Safe"
        eyebrowShort="75 PG-13 Questions"
        title="Clean Rice Purity Test"
        intro="The same game, none of the awkward questions. Check everything you have done, from crushes to curfews, then calculate your score."
        jump={{ href: "#score-actions", label: "Jump to Calculate", short: "Calculate" }}
      />
      <PurityQuiz config={CLEAN_QUIZ} />

      <Article className="border-t border-light-outline-variant">
        <h2>A purity test you can actually share at school</h2>
        <p>
          The classic Rice Purity Test was written by college students, for college students, and about half of it is about
          adult relationships. That makes it a bad fit for a middle school group chat, a youth group icebreaker, or a sleepover
          with younger cousins. This clean edition keeps everything fun about the original (the checklist, the score, the
          comparing) and swaps the content for things teens actually relate to.
        </p>
        <p>
          The 75 questions fall into four groups. <strong>Crushes &amp; Friendship</strong> covers notes, school dances, and that
          one celebrity crush. <strong>Screens &amp; Social</strong> is the all-nighters, deleted posts, and accidental likes.{" "}
          <strong>Rules &amp; Mischief</strong> is curfew, detention, and sneaking snacks into the movies.{" "}
          <strong>Adventures &amp; Bravery</strong> is road trips, roller coasters, and dares.
        </p>

        <h2>How the score works</h2>
        <p>
          You start at 100 and lose an equal share for every item you check, so your result is always on the familiar 0 to 100
          scale. A score in the 90s means you are a certified angel. In the middle, you are the fun friend everyone wants on a
          road trip. Below 30, you have probably been grounded more than once. The result card also gives you an archetype like
          Chronically Online or Lovable Troublemaker.
        </p>

        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} />

        <h2>Ideas for using it in a group</h2>
        <ul>
          <li>Have everyone take it privately, then guess each other&apos;s scores before revealing.</li>
          <li>Compare archetypes instead of totals, which keeps it lighthearted.</li>
          <li>Use the compare link to see who is more of a rule-follower.</li>
          <li>Teachers: let students opt out and never ask anyone to read their score aloud.</li>
        </ul>
        <p>
          Parents wondering about the original test can read our <Link href="/parents-safety-guide/">parents safety guide</Link>.
          Adults who want the traditional version can <Link href="/">take the classic 100-question test</Link>.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          cards={[
            { href: "/compare/", title: "Compare with friends", desc: "Who is more of a rule-follower?", icon: "group" },
            { href: "/gamer-purity-test/", title: "Gamer Purity Test", desc: "100 questions for gamers of every age.", icon: "sports_esports" },
            { href: "/parents-safety-guide/", title: "Parents guide", desc: "Age suitability and privacy facts.", icon: "family_restroom" },
            { href: "/score-meaning/", title: "Score meaning", desc: "How purity scores are read.", icon: "bar_chart" },
          ]}
        />
      </Article>
      <JsonLd data={quizAppLd({ path: page.path, name: "Clean Rice Purity Test", description: page.description })} />
    </main>
  );
}
