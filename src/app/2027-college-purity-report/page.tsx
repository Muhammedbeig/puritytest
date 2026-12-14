import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { getStats } from "@/lib/stats";
import { COHORT_MIN, THRESHER_BENCHMARK } from "@/data/poll";
import { AGE_ESTIMATES, ALL_ESTIMATE, MAJOR_ESTIMATES } from "@/data/estimates";
import { Article, Breadcrumbs, Byline, Callout, DirectAnswer, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { AgeTable, LiveStatus, MajorTable } from "@/components/StatsTables";
import { JsonLd, articleLd } from "@/components/JsonLd";
import { absoluteUrl } from "@/data/site";

const page = PAGES.report;
export const metadata = pageMeta(page, { ogTitle: "2027 College Purity Report", ogSub: "Open, anonymous score data by age and major", type: "article" });

const faqs: Faq[] = [
  { q: "Where does the 2027 College Purity Report data come from?", a: <p>From people who finish the classic test on this site and choose to add their score, age group, and optionally their college major to an anonymous counter. Nothing else is collected.</p> },
  { q: "Can I use this data in an article?", a: <p>Yes. Please cite &quot;{SITE.name} 2027 College Purity Report&quot; and link to this page. For a custom cut of the data, reach out through the <Link href="/contact/">contact page</Link>.</p> },
  { q: "Which college major has the highest purity score?", a: <p>On our current estimates, Computer Science and Engineering sit at the top (about 67 and 66) and Art &amp; Design at the bottom (about 55). Each major switches to live data once it passes {COHORT_MIN} responses.</p> },
  { q: "How do you stop fake or duplicate submissions?", a: <p>Each browser can submit once, each network is limited to one submission every six hours, and every input is validated. No system is perfect, which is why we publish sample sizes next to every number.</p> },
];

export default async function ReportPage() {
  const stats = await getStats();
  const live = stats.configured && stats.all.n >= COHORT_MIN && stats.all.mean != null;

  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "2027 College Purity Report", path: page.path }]} />
      <Masthead
        eyebrow="Open Data · 2026–2027 Academic Year"
        eyebrowShort="Open Data Report"
        title="2027 College Purity Report"
        intro={
          <>
            Anonymous, opt-in Rice Purity scores by age group and college major, with every sample size shown.{" "}
            <Link href="/" className="text-light-primary underline">
              Take the test and add your score
            </Link>
            .
          </>
        }
      >
        <Byline updated="2026-12-14" />
      </Masthead>

      <Article>
        <DirectAnswer label="Key finding">
          {live ? (
            <>
              Across <strong>{stats.all.n.toLocaleString("en-US")}</strong> anonymous responses collected for the 2026–2027
              academic year, the average Rice Purity score is <strong>{stats.all.mean!.toFixed(1)}</strong> (median{" "}
              {stats.all.median}). The widely cited historical benchmark is {THRESHER_BENCHMARK.mean}.
            </>
          ) : (
            <>
              Our estimated 2026–2027 average Rice Purity score is <strong>{ALL_ESTIMATE.mean}</strong> (median{" "}
              {ALL_ESTIMATE.median}), falling from about {AGE_ESTIMATES.u18.mean} for under-18s to {AGE_ESTIMATES["22-24"].mean}{" "}
              for 22-24 year olds. Live figures replace these estimates as anonymous responses arrive. The widely cited historical
              benchmark is {THRESHER_BENCHMARK.mean}.
            </>
          )}
        </DirectAnswer>

        <h2>Average score by age group</h2>
        <AgeTable stats={stats} />
        <LiveStatus stats={stats} />

        <h2>Major leaderboard: most and least pure college majors</h2>
        <p>
          After taking the test, students can optionally add their major. Majors are ranked from highest average score (most
          pure) to lowest. Until a major reaches {COHORT_MIN} responses its figure is an estimate, kept within a narrow band around
          the college-age average, because differences between majors are much smaller than differences between ages. The spread
          runs from about {MAJOR_ESTIMATES.art.mean} to {MAJOR_ESTIMATES.cs.mean}.
        </p>
        <MajorTable stats={stats} />

        <h2>Methodology</h2>
        <p>
          We wanted a dataset journalists could trust and readers could check. That meant collecting as little as possible and
          being explicit about every limitation.
        </p>
        <div className="table-wrap">
          <table>
            <tbody>
              <tr>
                <th scope="row">Population</th>
                <td>Visitors who complete the classic 100-question test on {SITE.url.replace("https://", "")}</td>
              </tr>
              <tr>
                <th scope="row">Consent</th>
                <td>Opt-in only. Nobody is counted unless they press &quot;Add My Score Anonymously&quot;.</td>
              </tr>
              <tr>
                <th scope="row">Data collected</th>
                <td>Total score (0-100), age group, optional college major. No answers, names, emails, or accounts.</td>
              </tr>
              <tr>
                <th scope="row">Storage</th>
                <td>Aggregate counters only: one tally per score per cohort. Individual submissions are never stored as rows.</td>
              </tr>
              <tr>
                <th scope="row">Duplicate control</th>
                <td>One submission per browser, plus a six-hour limit per network using a salted, expiring hash.</td>
              </tr>
              <tr>
                <th scope="row">Publication threshold</th>
                <td>{COHORT_MIN} responses per cohort before live figures replace the labelled estimate.</td>
              </tr>
              <tr>
                <th scope="row">Estimates</th>
                <td>Modelled from the widely cited {THRESHER_BENCHMARK.mean} average and the age trend; shown as Estimate in the Responses column.</td>
              </tr>
              <tr>
                <th scope="row">Refresh</th>
                <td>Hourly</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Limitations you should know about</h2>
        <ul>
          <li>The sample is self-selected: people who visit a purity test site and choose to share are not a random slice of students.</li>
          <li>Responses are self-reported. Some people exaggerate in both directions.</li>
          <li>TikTok and Instagram traffic skews younger, which can pull averages up.</li>
          <li>Age group is a proxy for college year. We do not collect school names, so campus comparisons are not possible.</li>
        </ul>
        <p>
          For context on the historical {THRESHER_BENCHMARK.mean} figure and why online averages vary so much, see the{" "}
          <Link href="/average-score/">average Rice Purity score guide</Link>.
        </p>

        <Callout icon="auto_stories" title="For journalists, student papers, and researchers">
          You are welcome to cite and chart these figures. Please credit &quot;{SITE.name} 2027 College Purity Report&quot; with a
          link to {absoluteUrl(page.path)}. We can provide a custom breakdown (for example, a single major or age group) on request
          via the <Link href="/contact/">contact page</Link>. We never share anything beyond aggregates.
        </Callout>

        <FaqList faqs={faqs} />

        <LinkCards
          cards={[
            { href: "/", title: "Take the test and contribute", desc: "Add your anonymous score in one tap.", icon: "check_circle" },
            { href: "/average-score/", title: "Average score by age", desc: "Benchmarks and how to read them.", icon: "insights" },
            { href: "/score-meaning/", title: "Score meaning", desc: "What each tier represents.", icon: "bar_chart" },
            { href: "/college-purity-tests/", title: "College editions", desc: "Campus-specific purity tests.", icon: "school" },
          ]}
        />
      </Article>
      <JsonLd
        data={articleLd({ path: page.path, headline: "2027 College Purity Report: Rice Purity Scores by Age and Major", description: page.description, datePublished: "2026-12-14", dateModified: "2026-12-14", type: "Report" })}
      />
    </main>
  );
}
