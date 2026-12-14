import Link from "next/link";
import { PAGES } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { getStats } from "@/lib/stats";
import { COHORT_MIN } from "@/data/poll";
import { Article, Breadcrumbs, Byline, DirectAnswer, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { AgeTable, LiveStatus } from "@/components/StatsTables";
import { JsonLd, articleLd } from "@/components/JsonLd";
import { AdSlot } from "@/components/AdSlot";

const page = PAGES.averageScore;
export const metadata = pageMeta(page, { ogTitle: "Average Rice Purity Score", ogSub: "By age and college year, with sources", type: "article" });

const faqs: Faq[] = [
  {
    q: "What is the average Rice Purity score?",
    a: <p>The most widely quoted figure is 61.46. It is attributed to The Rice Thresher&apos;s collection of roughly 125,000 online scores gathered before 2018. Treat it as a historical benchmark, not a census.</p>,
  },
  {
    q: "What is the average Rice Purity score for a 16 year old?",
    a: <p>No reliable public dataset breaks scores out for 16-year-olds. Our estimate for under-18s is around 79, well above the overall average, because most teens leave the second half of the classic test blank. For this age group, the <Link href="/clean-rice-purity-test/">Clean Rice Purity Test</Link> is a better fit.</p>,
  },
  {
    q: "What is the average Rice Purity score for college students?",
    a: <p>The 61.46 benchmark comes from an audience made up largely of college students, so it is the closest published reference for that group. Our table estimates about 68 for 18-19 year olds, 61 for 20-21, and 54 for 22-24, and switches each group to live data once it has {COHORT_MIN} responses.</p>,
  },
  {
    q: "Is 70 a normal Rice Purity score?",
    a: <p>Yes. A 70 is a little above the widely quoted average and is very common among first- and second-year college students.</p>,
  },
  {
    q: "Why are online averages unreliable?",
    a: <p>Anyone can take the test, many people take it more than once, some answer as a joke, and the people who share their score are not a random sample. That is why we publish sample sizes and only show cohorts once they are large enough.</p>,
  },
];

export default async function AverageScorePage() {
  const stats = await getStats();
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Average Score", path: page.path }]} />
      <Masthead
        eyebrow="Benchmarks · 2026–2027 Data"
        eyebrowShort="Benchmarks"
        title="Average Rice Purity Score by Age & College Year"
        intro={
          <>
            Is your number normal? Here is what the published figure really measures, plus averages for every age group.{" "}
            <Link href="/" className="text-light-primary underline">
              Calculate your score
            </Link>{" "}
            to compare.
          </>
        }
      >
        <Byline updated="2026-12-14" />
      </Masthead>

      <Article>
        <DirectAnswer label="The short answer">
          The most widely quoted average Rice Purity score is <strong>61.46</strong>, attributed to The Rice Thresher&apos;s data from
          roughly 125,000 online takers before 2018. Averages fall with age: we estimate about 79 for under-18s, 68 at 18-19,
          61 at 20-21, and 54 at 22-24.
        </DirectAnswer>

        <h2>Published reference figures</h2>
        <p>
          There is no official, current, peer-reviewed average. What exists is a handful of historical figures that get repeated
          across the web. We list them with what we could and could not confirm, because a number without a source is just a
          guess wearing a lab coat.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Figure</th>
                <th>Source</th>
                <th>Sample</th>
                <th>How much to trust it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-mono font-bold">61.46</td>
                <td>Attributed to The Rice Thresher&apos;s online test data</td>
                <td>About 125,000 scores, collected before 2018</td>
                <td>Widely cited, large sample, self-selected and dated. We could not access the original report to verify it.</td>
              </tr>
              <tr>
                <td className="font-mono font-bold">Not comparable</td>
                <td>The Rice Thresher, March 7, 1924</td>
                <td>119 female undergraduates, 10 questions</td>
                <td>A real historical survey, but a different 10-item test, so it cannot be compared with today&apos;s 100-point scale.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>2026–2027 averages by age group</h2>
        <p>
          The table starts from modelled estimates, anchored on the 61.46 benchmark and the way scores fall with age. After
          scoring, anyone can add their total, age group, and optionally their major to an anonymous counter. No answers, names,
          or accounts are involved. Once an age group reaches {COHORT_MIN} responses, its estimate is replaced by live data and the
          Responses column shows the real count.
        </p>
        <AgeTable stats={stats} />
        <LiveStatus stats={stats} />
        <p>
          The full methodology, including how we handle duplicates and jokers, lives in the{" "}
          <Link href="/2027-college-purity-report/">2027 College Purity Report</Link>, along with the major leaderboard.
        </p>

        <h2>Average by college year</h2>
        <p>
          We do not ask for class year directly, because people take a gap year, transfer, or study part time. Age is a cleaner
          signal. As a rough guide, freshmen and sophomores are mostly in the 18-19 group, juniors and seniors in 20-21, and
          graduate students and recent alumni in 22-24. Read the table above with that mapping in mind.
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>College year</th>
                <th>Closest age group</th>
                <th>What usually changes in this stage</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">Incoming freshman</td>
                <td>18-19</td>
                <td>Romance section partly checked; nightlife and campus-rules items still mostly blank.</td>
              </tr>
              <tr>
                <td className="font-bold">End of freshman year</td>
                <td>18-19</td>
                <td>The single biggest drop for most people, driven by parties, dorm life, and new relationships.</td>
              </tr>
              <tr>
                <td className="font-bold">Junior and senior</td>
                <td>20-21</td>
                <td>Slower, steadier movement. Longer relationships tend to push down the second half of the list.</td>
              </tr>
              <tr>
                <td className="font-bold">Graduate and after</td>
                <td>22-24 and up</td>
                <td>Scores keep drifting down slowly; most remaining items are rare or extreme ones.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>The right-hand column describes how the checklist is built, not measured survey results.</p>

        <AdSlot slot={process.env.NEXT_PUBLIC_AD_SLOT_GUIDE} />

        <h2>Why averages fall with age</h2>
        <p>
          It is mostly arithmetic. The test asks whether you have <em>ever</em> done something, so a score can only stay the
          same or go down. Add more years and more opportunities, and the number drifts lower. The list is also ordered from mild
          to intense, so the first points people lose are holding hands and first dates, while the last ones are rare entries
          many people never check.
        </p>

        <h2>Why most online averages are misleading</h2>
        <p>
          Plenty of sites publish neat tables like &quot;16 year olds: 87&quot; with no sample size and no source. Be skeptical. Quiz
          traffic is self-selected, skews young because of TikTok, includes people who answer as a joke, and counts the same
          person every time they retake it. Even a large dataset like the one behind 61.46 cannot fix those problems, it can only
          average over them.
        </p>
        <p>
          Our approach is to show sample sizes, keep the data anonymous, rate-limit repeat submissions, and refuse to display a
          cohort until it is large enough to mean something.
        </p>

        <h2>How to compare yourself fairly</h2>
        <ul>
          <li>Compare with people your own age, not the overall average.</li>
          <li>Look at your category breakdown; two identical totals can hide very different lives.</li>
          <li>Retake it in six months and compare against yourself, which is the only truly fair benchmark.</li>
        </ul>
        <p>
          Want a quick side-by-side with a friend instead? The <Link href="/compare/">compare tool</Link> does it with a private
          link.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          title="Related guides"
          cards={[
            { href: "/score-meaning/", title: "What your score means", desc: "Every tier from 0 to 100.", icon: "bar_chart" },
            { href: "/2027-college-purity-report/", title: "2027 College Purity Report", desc: "Methodology and major leaderboard.", icon: "auto_stories" },
            { href: "/history/", title: "History of the test", desc: "Where 61.46 and the 1924 survey come from.", icon: "history" },
            { href: "/", title: "Take the classic test", desc: "100 questions, private and instant.", icon: "check_circle" },
          ]}
        />
      </Article>

      <JsonLd
        data={articleLd({ path: page.path, headline: "Average Rice Purity Score by Age and College Year", description: page.description, datePublished: "2026-12-14", dateModified: "2026-12-14" })}
      />
    </main>
  );
}
