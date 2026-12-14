import Link from "next/link";
import { PAGES } from "@/data/site";
import { CLASSIC_TIERS } from "@/data/quizzes/classic";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, Byline, Callout, DirectAnswer, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, articleLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

const page = PAGES.scoreMeaning;
export const metadata = pageMeta(page, { ogTitle: "Rice Purity Score Meaning", ogSub: "The full 0 to 100 chart, explained", type: "article" });

const BANDS = [
  { range: "100", name: "Untouched", reading: "None of the 100 items apply. Common for younger teens and people who simply have not had the opportunities yet." },
  { range: "95-99", name: "Pure Angel", reading: "One to five items, nearly always from the first block: holding hands, a date, maybe a first kiss." },
  { range: "85-94", name: "Barely Started", reading: "Early romance is mostly checked off. Parties, rules, and the second half of the list are still blank." },
  { range: "75-84", name: "Mostly Wholesome", reading: "A relationship or two and the odd late night. Typical of high school seniors and many first-semester freshmen." },
  { range: "65-74", name: "Getting Experienced", reading: "Romance plus some nightlife. This is where many people land after their first year of college." },
  { range: "55-64", name: "Right Around Average", reading: "The neighborhood of the widely quoted 61.46 average. A mix of every category, nothing extreme." },
  { range: "45-54", name: "Seasoned Explorer", reading: "You have checked items from all four sections, usually including several from the adult-relationship half." },
  { range: "30-44", name: "Wild Card", reading: "Most of the nightlife and rules section is gone, and a good share of the back half too." },
  { range: "15-29", name: "Very Experienced", reading: "Few items are left, and the remaining ones tend to be the rare or extreme entries near the end." },
  { range: "0-14", name: "Absolute Legend", reading: "Almost the entire list. Scores this low are rare, and some people get here by joking around." },
];

const faqs: Faq[] = [
  {
    q: "What is a good Rice Purity Test score?",
    a: <p>There is no objectively good score. If you want the closest thing to a benchmark, the most widely quoted average is 61.46, and scores in the 40s to 70s are very common among college students. A score is good if it is honest.</p>,
  },
  {
    q: "Is a low Rice Purity score bad?",
    a: <p>No. A low score means you have checked more boxes, nothing else. It does not measure kindness, intelligence, values, or whether you are a good partner or friend.</p>,
  },
  {
    q: "What does a score of 69 mean on the Rice Purity Test?",
    a: <p>A 69 means you checked 31 items. That usually covers most of the romance section, some nightlife or rule-breaking, and a few items from the second half. It sits just above the widely quoted average.</p>,
  },
  {
    q: "Is 50 a low Rice Purity score?",
    a: <p>A 50 is below the widely quoted average of about 61 but well within the normal range for people in their twenties. You have checked half the list, typically spread across all four sections.</p>,
  },
  {
    q: "Can your Rice Purity score go up?",
    a: <p>Not on the honest version. The questions ask whether you have ever done something, so scores only stay the same or go down. Retaking it every six months shows your personal timeline.</p>,
  },
  {
    q: "Why do my friends and I have such different scores?",
    a: <p>Age, relationships, how social your first year of college was, and simple opportunity all matter far more than personality. Two people one year apart in age can easily be 20 points apart.</p>,
  },
];

export default function ScoreMeaningPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Score Meaning", path: page.path }]} />
      <Masthead
        eyebrow="Score Guide · 0–100 Chart"
        eyebrowShort="Score Guide"
        title="Rice Purity Test Score Meaning"
        intro={
          <>
            What your number actually says, tier by tier. Have not taken it yet?{" "}
            <Link href="/" className="text-light-primary underline">
              Take the classic 100-question Rice Purity Test
            </Link>{" "}
            first, then come back.
          </>
        }
      >
        <Byline updated="2026-12-14" />
      </Masthead>

      <Article>
        <DirectAnswer>
          A Rice Purity score is 100 minus the number of items you have done. 100 means none apply and 0 means all of them do.
          Scores in the 40s to 70s are very common among college students, and the most widely quoted average is 61.46. Higher is not better.
          It only counts experiences.
        </DirectAnswer>

        <h2>The five tiers on our result card</h2>
        <p>
          When you press Calculate, the result card labels your score with one of five tiers. They are deliberately playful, because
          the test itself is a game, but the cut-offs are consistent so you can compare with friends.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Score</th>
                <th>Tier</th>
                <th>What it usually means</th>
              </tr>
            </thead>
            <tbody>
              {CLASSIC_TIERS.map((t, i) => {
                const hi = i === 0 ? 100 : CLASSIC_TIERS[i - 1].min - 1;
                return (
                  <tr key={t.label}>
                    <td className="font-mono whitespace-nowrap">
                      {t.min}-{hi}
                    </td>
                    <td className="font-bold whitespace-nowrap">{t.label}</td>
                    <td>{t.desc}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <h2>The full 0 to 100 Rice Purity score chart</h2>
        <p>
          Five tiers are fine for a quick read, but the real story is in the details. Because the 100 questions run roughly from
          mild to intense, your score also tells you how far down the list you have gotten. Here is a finer ten-band chart.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Score</th>
                <th>Band</th>
                <th>Typical pattern of checked items</th>
              </tr>
            </thead>
            <tbody>
              {BANDS.map((b) => (
                <tr key={b.range}>
                  <td className="font-mono whitespace-nowrap">{b.range}</td>
                  <td className="font-bold whitespace-nowrap">{b.name}</td>
                  <td>{b.reading}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          These bands describe how the checklist is built, not survey data. For real numbers by age, see the{" "}
          <Link href="/average-score/">average Rice Purity score by age</Link>.
        </p>

        <h2>So what is a &quot;good&quot; score?</h2>
        <p>
          People ask this more than anything else, and the honest answer is that the question does not have one. The test was
          born as a newspaper joke and a freshman icebreaker, not a measuring stick. A 92 is not a gold star and a 38 is not a
          warning sign.
        </p>
        <p>
          What a score can do is give you a reference point against people your own age. A 16-year-old with an 85 and a
          24-year-old with an 85 are in very different spots relative to their peers, and both are completely normal. If you
          want a single anchor, use the widely quoted 61.46 average and remember it skews toward college students, the group
          most likely to take the test.
        </p>

        <h2>Why two people with the same score can be completely different</h2>
        <p>
          Picture two friends who both score 62. One has been in a long relationship since sophomore year of high school and
          has barely been to a party. The other has never dated but spent freshman year at every event on campus. Same number,
          totally different lives.
        </p>
        <p>
          That is why our result screen splits your checks into four groups: Romance, Digital, Party &amp; Rules, and Wild. The
          breakdown, the radar chart, and your archetype tell you <em>where</em> your points went, which is far more interesting
          than the total. If you are comparing with friends, the <Link href="/compare/">compare tool</Link> shows both shapes side
          by side.
        </p>

        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} />

        <h2>Common mistakes when reading your result</h2>
        <ul>
          <li>
            <strong>Treating it as a moral grade.</strong> The checklist mixes harmless things (holding hands) with genuinely
            risky ones. Adding them up does not produce a character score.
          </li>
          <li>
            <strong>Comparing across age gaps.</strong> A high school junior and a fourth-year student should not compare totals
            and draw conclusions. Compare within your own year.
          </li>
          <li>
            <strong>Inflating or deflating to fit in.</strong> The fun only works if everyone is honest. Your answers stay on your
            device, so there is no audience to perform for.
          </li>
          <li>
            <strong>Forgetting the list is old.</strong> Some items reflect older campus culture. A few have aged badly, and a
            score built on them is a snapshot of a tradition, not of you.
          </li>
        </ul>

        <h2>Watching your score change over time</h2>
        <p>
          The score only ever stays the same or drops, which makes it a surprisingly fun personal timeline. Many people take it
          at the start of college, again after their first year, and again at graduation. Our results screen saves dated scores
          in your browser and offers a six-month calendar reminder, so you can track your own &quot;purity drop&quot; without an
          account.
        </p>

        <Callout title="A note for parents and younger readers">
          The classic test includes adult topics. If you are under 18 or sharing with younger students, the{" "}
          <Link href="/clean-rice-purity-test/">Clean Rice Purity Test</Link> keeps the same format with 75 school-safe questions,
          and the <Link href="/parents-safety-guide/">parents guide</Link> covers privacy and age suitability.
        </Callout>

        <FaqList faqs={faqs} />

        <LinkCards
          title="Related guides"
          cards={[
            { href: "/", title: "Calculate your score", desc: "The classic 100 questions, private and instant.", icon: "check_circle" },
            { href: "/average-score/", title: "Average score by age", desc: "Benchmarks and live opt-in data.", icon: "insights" },
            { href: "/history/", title: "History of the test", desc: "From a 1924 newspaper survey to TikTok.", icon: "history" },
            { href: "/compare/", title: "Compare with friends", desc: "Side-by-side cards without sharing answers.", icon: "group" },
          ]}
        />
      </Article>

      <JsonLd
        data={articleLd({ path: page.path, headline: "Rice Purity Test Score Meaning: The Full 0 to 100 Chart", description: page.description, datePublished: "2026-12-14", dateModified: "2026-12-14" })}
      />
    </main>
  );
}
