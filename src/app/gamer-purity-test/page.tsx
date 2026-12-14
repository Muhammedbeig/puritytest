import Link from "next/link";
import { PAGES } from "@/data/site";
import { GAMER_QUIZ } from "@/data/quizzes/variants";
import { pageMeta } from "@/lib/meta";
import { PurityQuiz } from "@/components/quiz/PurityQuiz";
import { Article, Breadcrumbs, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, quizAppLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

const page = PAGES.gamer;
export const metadata = pageMeta(page, { ogTitle: "Gamer Purity Test", ogSub: "100 questions for real gamers" });

const faqs: Faq[] = [
  { q: "What is the gamer purity test?", a: <p>It is a 100-question checklist of gaming experiences, from rage quits and all-nighters to building a PC and streaming. A lower score means you have lived more of gaming culture.</p> },
  { q: "Is the gamer purity test appropriate for kids?", a: <p>Yes. There is nothing explicit in it. It talks about spending money, staying up late, and online behavior, so it can even start a useful conversation about gaming habits.</p> },
  { q: "What is a good gamer purity score?", a: <p>Casual players usually score in the 70s to 90s. Dedicated players who stream, mod, and grind ranked tend to land below 50. Any score is valid.</p> },
  { q: "Can I use it on stream?", a: <p>Yes. It is safe for any platform, and Streamer Mode adds a countdown reveal with confetti. You can also challenge chat members with compare links.</p> },
];

export default function GamerTestPage() {
  return (
    <main id="main" className="flex-1 flex flex-col">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "College & Niche Tests", path: "/college-purity-tests/" }, { name: "Gamer Purity Test", path: page.path }]} />
      <Masthead
        eyebrow="100 Questions · Gamers Only"
        eyebrowShort="100 Questions"
        title="Gamer Purity Test"
        intro="Rage quits, all-nighters, loot boxes, and Discord calls that never end. Check everything you have done and find out how gamer you really are."
        jump={{ href: "#score-actions", label: "Jump to Calculate", short: "Calculate" }}
      />
      <PurityQuiz config={GAMER_QUIZ} />

      <Article className="border-t border-light-outline-variant">
        <h2>The purity test for people who say &quot;one more game&quot;</h2>
        <p>
          Gaming has its own rites of passage. The first time you finish a game at 100 percent. The first controller you
          threw. The ranked grind at 4 a.m., the Discord server that became a second family, the battle pass you bought and
          never finished. This test collects 100 of those moments.
        </p>
        <p>
          The questions are grouped into four categories. <strong>Grind &amp; Skill</strong> is completion runs, hardest
          difficulties, and soulslike suffering. <strong>Online &amp; Social</strong> is rage quits, guilds, LAN parties, and
          friendships forged in voice chat. <strong>Spending &amp; Setup</strong> covers microtransactions, PC builds, and RGB.{" "}
          <strong>Creator &amp; Culture</strong> is streaming, clips, esports, mods, and game jams.
        </p>

        <h2>What your gamer archetype means</h2>
        <p>
          Your result card names the category you have checked most. A Tryhard Speedrunner lives in the grind. A Discord Goblin
          is defined by the people they play with. A Battlestation Builder has spent more time on their setup than on some
          games. Streamer Energy goes to people who make content, not just consume it. Max out everything and you become the
          Final Boss.
        </p>

        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} />

        <h2>Challenge your squad</h2>
        <p>
          After scoring, send a compare link to your duo partner or clan and see who is the bigger gamer. Streaming it? Turn on
          Streamer Mode in the bar above the questions for a dramatic countdown reveal, or use the{" "}
          <Link href="/compare/">creator reveal tool</Link> to put two guests head to head.
        </p>
        <p>
          Want the original? You can <Link href="/">take the classic Rice Purity Test</Link>, or try one of the{" "}
          <Link href="/college-purity-tests/">college campus editions</Link>.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          cards={[
            { href: "/compare/", title: "Challenge a friend", desc: "Who is the bigger gamer?", icon: "group" },
            { href: "/college-purity-tests/", title: "College editions", desc: "Waterloo, Berkeley, UCLA, and UBC.", icon: "school" },
            { href: "/clean-rice-purity-test/", title: "Clean Rice Purity Test", desc: "75 PG-13 questions.", icon: "shield" },
            { href: "/", title: "Classic Rice Purity Test", desc: "The original 100 questions.", icon: "check_circle" },
          ]}
        />
      </Article>
      <JsonLd data={quizAppLd({ path: page.path, name: "Gamer Purity Test", description: page.description })} />
    </main>
  );
}
