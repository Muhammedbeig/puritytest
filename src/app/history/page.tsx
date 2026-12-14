import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, Byline, Callout, DirectAnswer, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, articleLd } from "@/components/JsonLd";

const page = PAGES.history;
export const metadata = pageMeta(page, { ogTitle: "History of the Rice Purity Test", ogSub: "From a 1924 student newspaper to TikTok", type: "article" });

const TIMELINE = [
  { year: "1924", text: "On March 7, The Rice Thresher prints the results of an informal ten-question survey of 119 female undergraduates at Rice Institute (now Rice University)." },
  { year: "1935", text: "A campus-wide \"purity test\" at Barnard College is reported in Columbia's humor magazine, The Jester. The issue is briefly censored." },
  { year: "1936", text: "A newspaper in Madras reports a 20-question test at a Toronto university, scored by subtracting marks from 100, the same logic used today." },
  { year: "1939", text: "A \"Virtue Test\" circulates at Indiana University. It is later reprinted by folklorists Alan Dundes and Carl Pagter." },
  { year: "1966", text: "A purity test appears in the syndicated Ask Ann Landers advice column, bringing the format to a national audience." },
  { year: "1975", text: "Dundes and Pagter publish Work Hard and You Shall Be Rewarded, an anthology of office folklore that preserves early tests, including a Caltech version." },
  { year: "1980s", text: "Purity tests start circulating online among students on early networks." },
  { year: "1988", text: "The Thresher publishes \"The New and Improved 1988 Rice Trasher Purity Test\" on its satirical April 1 backpage: 150 questions." },
  { year: "1994", text: "The first web-based purity test appears, according to Wikipedia's summary of the format's history." },
  { year: "2012", text: "The Thresher is still publishing a version of the test most years." },
  { year: "2020s", text: "The 100-question Rice Purity Test goes viral on TikTok, with Gen Z users sharing scores and reaction videos." },
];

const faqs: Faq[] = [
  { q: "When was the Rice Purity Test created?", a: <p>Its roots go back to March 1924, when The Rice Thresher published a ten-question survey of 119 female students. The modern 100-question version grew out of later rewrites, including a 150-question edition in 1988.</p> },
  { q: "Who created the Rice Purity Test?", a: <p>No single author is credited. It evolved through decades of student-written versions in The Rice Thresher and other campus publications.</p> },
  { q: "Why is it called the Rice Purity Test?", a: <p>Because its best-known version came from The Rice Thresher, the student newspaper of Rice University in Houston, Texas.</p> },
  { q: "Is the Rice Purity Test made by Rice University?", a: <p>No. It is a student newspaper tradition, not an official university survey, and Rice University does not administer the online versions. {SITE.name} is an independent tribute site.</p> },
  { q: "Why did the Rice Purity Test go viral?", a: <p>It is quick, it produces a single shareable number, and comparing scores with friends is irresistible. Those traits made it perfect for TikTok and group chats.</p> },
];

export default function HistoryPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "History", path: page.path }]} />
      <Masthead
        eyebrow="History · 1924 to Today"
        eyebrowShort="History"
        title="History of the Rice Purity Test"
        intro={
          <>
            How a student newspaper joke became a century-old rite of passage. Or skip the history and{" "}
            <Link href="/" className="text-light-primary underline">
              take the Real Rice Purity Test
            </Link>
            .
          </>
        }
      >
        <Byline updated="2026-12-14" />
      </Masthead>

      <Article>
        <DirectAnswer>
          The Rice Purity Test traces back to March 7, 1924, when The Rice Thresher, Rice University&apos;s student newspaper,
          published a ten-question survey of 119 female undergraduates. Student writers expanded and rewrote it for decades,
          including a 150-question version in 1988, before the 100-question format went viral online.
        </DirectAnswer>

        <h2>It started as a student newspaper survey</h2>
        <p>
          In the spring of 1924, Rice Institute in Houston was barely a decade old. The student paper, The Rice Thresher, ran a
          front-page piece with the results of an informal survey of 119 women on campus. The ten questions were tame by modern
          standards. One asked whether the student had ever been drunk, another whether she had ever danced
          &quot;conspicuously,&quot; and one simply asked if she had done anything she would not tell her mother.
        </p>
        <p>
          It was a piece of campus humor, not research. But it established a format that would outlive everyone who read it: a
          list of yes-or-no questions, and a final tally that says something about how sheltered you are.
        </p>

        <h2>Rice was not the only campus doing it</h2>
        <p>
          The idea spread, or perhaps sprang up independently, at schools across North America. Barnard College had a
          campus-wide test in 1935. A Toronto version from 1936 used 20 questions and subtracted marks from 100, which is exactly
          how scoring still works. Indiana University had a &quot;Virtue Test&quot; in 1939. Folklorists Alan Dundes, of UC Berkeley,
          and Carl Pagter later preserved several of these, including a Caltech &quot;Official Purity Test,&quot; in their 1975 collection
          of photocopied office and campus folklore.
        </p>
        <p>
          The format even reached newspaper advice columns. A purity test appeared in Ask Ann Landers in 1966, and a Texas
          teacher was later fired for distributing it, a reminder that these lists were controversial long before the internet.
        </p>

        <h2>The Thresher keeps rewriting it</h2>
        <p>
          Back at Rice, the test became a recurring bit. The Thresher revisited it again and again, often on its satirical
          backpage. On April 1, 1988, it ran &quot;The New and Improved 1988 Rice Trasher Purity Test&quot; with 150 questions. Later
          editions trimmed the list, and the 100-question version most people know today is the descendant of those rewrites.
          As of 2012 the paper was still publishing a version most years.
        </p>
        <p>
          Student accounts describe the test as part of the culture of Orientation Week, Rice&apos;s welcome period for new students,
          where comparing scores became an icebreaker. That freshman-year context explains why the questions read the way they do:
          they are written by college students, for college students.
        </p>

        <h2>From dorm rooms to the internet</h2>
        <p>
          Purity tests were among the earliest things students passed around online, and the first web-based version appeared in
          1994. Once the Rice version had a permanent home on the web, it became the default. The format is ideal for the
          internet: it takes five minutes, needs no account, and ends with one number that begs to be compared.
        </p>
        <p>
          In the 2020s, TikTok gave it a second life. Gen Z users filmed themselves taking it, stitched each other&apos;s results,
          and turned scores into memes. Today the phrase &quot;rice purity test&quot; is searched by people who have never heard of
          Rice University.
        </p>

        <h2>Timeline at a glance</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Year</th>
                <th>What happened</th>
              </tr>
            </thead>
            <tbody>
              {TIMELINE.map((t) => (
                <tr key={t.year}>
                  <td className="font-mono font-bold whitespace-nowrap">{t.year}</td>
                  <td>{t.text}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h2>Why a 100-year-old quiz still works</h2>
        <p>
          The questions have changed many times, but the appeal has not. It lets people talk about awkward topics through a game,
          compare notes without telling the whole story, and mark time: the score at the start of college, the score at the end.
          That is also why it needs care. The list mixes harmless experiences with genuinely risky ones, and it should never be
          treated as a measure of anyone&apos;s worth. Our <Link href="/score-meaning/">score meaning guide</Link> covers how to read
          a result sensibly.
        </p>

        <Callout icon="auto_stories" title="Sources and how we verified this page">
          The 1924 survey (The Thresher, Vol. 9, No. 22, March 7, 1924), the 1988 edition (Vol. 75, No. 24.5, April 1, 1988), and
          the other historical versions are summarized from the sourced Wikipedia article on purity tests and the digitized
          Thresher archive at the Portal to Texas History. Where dates in secondary sources conflict, we have left out the exact
          year rather than guess. {SITE.disclaimer}
        </Callout>

        <FaqList faqs={faqs} />

        <LinkCards
          title="Keep reading"
          cards={[
            { href: "/", title: "Take the classic test", desc: "The 100-question checklist, scored privately.", icon: "check_circle" },
            { href: "/average-score/", title: "Average score by age", desc: "What the 61.46 benchmark really measures.", icon: "insights" },
            { href: "/college-purity-tests/", title: "College editions", desc: "Campus tests that carry the tradition on.", icon: "school" },
            { href: "/parents-safety-guide/", title: "Parents guide", desc: "What the test asks and who it suits.", icon: "family_restroom" },
          ]}
        />
      </Article>

      <JsonLd
        data={articleLd({ path: page.path, headline: "History of the Rice Purity Test: 1924 to Today", description: page.description, datePublished: "2026-12-14", dateModified: "2026-12-14" })}
      />
    </main>
  );
}
