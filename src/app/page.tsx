import Link from "next/link";
import { PAGES } from "@/data/site";
import { CLASSIC_QUIZ } from "@/data/quizzes/classic";
import { pageMeta } from "@/lib/meta";
import { PurityQuiz } from "@/components/quiz/PurityQuiz";
import { Article, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, quizAppLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

export const metadata = pageMeta(PAGES.home, { ogTitle: "Rice Purity Test", ogSub: "100 questions. Instant, private score." });

const faqs: Faq[] = [
  {
    q: "What is a good Rice Purity Test score?",
    a: (
      <p>
        There is no good or bad score. A higher number means you have done fewer of the 100 listed things, a lower one means
        more. Scores in the 40s to 70s are very common among college students. The <Link href="/score-meaning/">score meaning guide</Link>{" "}
        breaks down every tier.
      </p>
    ),
  },
  {
    q: "Is the Rice Purity Test private?",
    a: (
      <p>
        Yes. Your checkboxes are scored by JavaScript inside your own browser and are never sent anywhere. The only thing that can
        leave your device is the optional anonymous poll (total score, age group, major), and only if you press the button.
      </p>
    ),
  },
  {
    q: "How is the Rice Purity score calculated?",
    a: <p>You start at 100 and lose one point for every item you check. Check 26 items and your score is 74. That is the whole formula.</p>,
  },
  {
    q: "What is the average Rice Purity score?",
    a: (
      <p>
        The figure quoted most often is 61.46, attributed to The Rice Thresher&apos;s dataset of online scores collected before 2018.
        Averages shift a lot with age, so see the <Link href="/average-score/">average score by age</Link> page for context.
      </p>
    ),
  },
  {
    q: "Is this the official Rice University test?",
    a: (
      <p>
        No. This site is an independent tribute to the survey first printed in The Rice Thresher student newspaper in 1924. It is
        not run or endorsed by Rice University or the Thresher.
      </p>
    ),
  },
  {
    q: "Is there a version for younger teens?",
    a: (
      <p>
        Yes. The <Link href="/clean-rice-purity-test/">Clean Rice Purity Test</Link> has 75 school-safe questions about crushes,
        curfews, and harmless chaos, with no explicit items.
      </p>
    ),
  },
];

export default function HomePage() {
  return (
    <main id="main" className="flex-1 flex flex-col">
      <Masthead
        eyebrow="100 Questions · 0–100 Scale"
        eyebrowShort="100 Questions"
        title="Rice Purity Test"
        intro={
          <>
            <span className="hidden sm:inline">
              See where you land from 0 to 100. Check every item you have actually done, then calculate your score at the bottom.
            </span>
            <span className="sm:hidden">
              See where you land from 0 to 100. Check every item you have done, then tap Calculate My Score.
            </span>
            <span className="block mt-1 font-label text-label-md text-light-on-surface-variant">
              Private: answers never leave your browser. No sign-up.
            </span>
          </>
        }
        jump={{ href: "#score-actions", label: "Jump to Calculate", short: "Calculate" }}
      />

      <PurityQuiz config={CLASSIC_QUIZ} />

      <Article className="border-t border-light-outline-variant">
        <h2>What the Rice Purity Test actually is</h2>
        <p>
          The Rice Purity Test is a 100-item checklist of life experiences, from holding hands to run-ins with campus rules. It
          started as a self-graded survey in <em>The Rice Thresher</em>, the student newspaper of Rice University in Houston, and
          over the decades it became an orientation week icebreaker that new students passed around to compare notes. Today it is
          mostly a TikTok and group-chat ritual: everyone takes it, everyone compares, nobody takes it too seriously.
        </p>
        <p>
          The questions run roughly in order of intensity. The first dozen are about romance and crushes, the middle covers
          parties, rules, and the occasional police encounter, and the back half moves into adult relationships. That ordering is
          why scores cluster in predictable bands, and why the same person can drop twenty points between senior year of high
          school and the end of freshman year.
        </p>

        <h2>How your score is calculated</h2>
        <p>
          Everyone starts at 100. Each box you check subtracts one point, so 100 means none of the items apply and 0 means all of
          them do. The result card also sorts your checks into four groups (Romance, Digital, Party &amp; Rules, and Wild) so you
          can see where your points went, and gives you a lighthearted archetype like Lawful Angel or Weekend Chaos.
        </p>
        <p>
          Wondering whether your number is normal? The <Link href="/score-meaning/">0 to 100 score chart</Link> explains each tier,
          and the <Link href="/average-score/">average score guide</Link> shows how results shift with age.
        </p>

        <h2>Private by design</h2>
        <p>
          Nothing you tick is uploaded. Scoring happens in your browser, progress is saved only on your device, and share links
          contain your total and category numbers, never individual answers. Taking it with friends? Send a{" "}
          <Link href="/compare/">compare link</Link> and see who scored higher without anyone revealing specifics.
        </p>

        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} />

        <LinkCards
          title="Keep exploring"
          cards={[
            { href: "/score-meaning/", title: "What your score means", desc: "Every tier from 0 to 100, explained.", icon: "bar_chart" },
            { href: "/average-score/", title: "Average score by age", desc: "Is your number normal for your age?", icon: "insights" },
            { href: "/compare/", title: "Compare with friends", desc: "Private side-by-side cards and Streamer Mode.", icon: "group" },
            { href: "/clean-rice-purity-test/", title: "Clean PG-13 edition", desc: "75 school-safe questions for teens.", icon: "shield" },
            { href: "/couples-purity-test/", title: "Couples Purity Test", desc: "50 relationship milestones to take together.", icon: "favorite" },
            { href: "/college-purity-tests/", title: "College editions", desc: "Waterloo, Berkeley, UCLA, and UBC tests.", icon: "school" },
            { href: "/2027-college-purity-report/", title: "2027 College Purity Report", desc: "Open, anonymous score data by age and major.", icon: "auto_stories" },
          ]}
        />

        <FaqList faqs={faqs} />
      </Article>

      <JsonLd
        data={quizAppLd({
          path: "/",
          name: "Rice Purity Test",
          description: PAGES.home.description,
        })}
      />
    </main>
  );
}
