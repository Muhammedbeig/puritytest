import Link from "next/link";
import { PAGES } from "@/data/site";
import { CAMPUSES } from "@/data/quizzes/campus";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, Byline, DirectAnswer, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, articleLd } from "@/components/JsonLd";

const page = PAGES.collegeHub;
export const metadata = pageMeta(page, { ogTitle: "College Purity Tests", ogSub: "Waterloo, Berkeley, UCLA, and UBC editions" });

const faqs: Faq[] = [
  { q: "What is a college purity test?", a: <p>A college purity test is a campus-specific checklist, usually 100 items, about life at one school: its classes, dorms, food, and traditions. Lower scores mean you have done more of what that campus is known for.</p> },
  { q: "Are college purity tests explicit?", a: <p>Ours are not. Every campus edition on this site is PG-13 and focuses on student life. The classic Rice Purity Test is the only version here with adult questions.</p> },
  { q: "Will you add my school?", a: <p>We add campuses slowly and only when we can write questions that are genuinely specific to that school. Suggest yours through the <Link href="/contact/">contact page</Link>, ideally with a few traditions only locals would know.</p> },
  { q: "Are these tests made by the universities?", a: <p>No. Every campus edition is an independent, fan-made tribute and is not affiliated with or endorsed by the schools named.</p> },
];

export default function CollegeHubPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "College Tests", path: page.path }]} />
      <Masthead
        eyebrow="Campus Editions Directory"
        eyebrowShort="Campus Editions"
        title="College Purity Tests"
        intro={
          <>
            Purity tests written around real campus traditions. Each one is clean, 100 questions long, and at least two-thirds
            unique to its school. Prefer the original? <Link href="/" className="text-light-primary underline">Take the Real Rice Purity Test</Link>.
          </>
        }
      >
        <Byline updated="2026-12-14" />
      </Masthead>

      <Article>
        <DirectAnswer>
          College purity tests are campus-specific versions of the Rice Purity Test. Instead of the classic adult questions,
          they ask about a school&apos;s classes, dorms, food, and traditions. This directory has editions for the University of
          Waterloo, UC Berkeley, UCLA, and UBC.
        </DirectAnswer>

        <h2>Choose your campus</h2>
        <ul className="list-none! pl-0! grid sm:grid-cols-2 gap-3">
          {CAMPUSES.map((c) => (
            <li key={c.slug} className="mt-0!">
              <Link
                href={`/college/${c.slug}/`}
                className="no-underline! h-full flex flex-col gap-1.5 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 hover:bg-light-surface-container-low hover:border-light-outline transition-colors duration-state-change"
              >
                <span className="font-label text-label-md uppercase tracking-wider text-light-on-surface-variant">{c.city}</span>
                <span className="font-headline text-headline-md text-light-on-surface">{c.short} Purity Test</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">{c.lede}</span>
                <span className="mt-auto pt-2 font-label text-label-lg text-light-primary">Take the {c.short} test →</span>
              </Link>
            </li>
          ))}
        </ul>

        <h2>How the campus editions compare</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Edition</th>
                <th>What it is really about</th>
                <th>Signature questions</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold"><Link href="/college/waterloo-purity-test/">Waterloo</Link></td>
                <td>Co-op life and surviving the geese</td>
                <td>WaterlooWorks refreshes, PAC exams, the Plaza, the pink tie</td>
              </tr>
              <tr>
                <td className="font-bold"><Link href="/college/berkeley-purity-test/">Berkeley</Link></td>
                <td>Libraries, activism, and Bay Area exploring</td>
                <td>Berkeley Time, Sather Gate, Moffitt, Big Game, the Big C</td>
              </tr>
              <tr>
                <td className="font-bold"><Link href="/college/ucla-purity-test/">UCLA</Link></td>
                <td>Hill life, dining halls, and LA weekends</td>
                <td>Bruin Walk, B-Plate, Diddy Riese, the 8-clap, Beat &apos;SC Week</td>
              </tr>
              <tr>
                <td className="font-bold"><Link href="/college/ubc-purity-test/">UBC</Link></td>
                <td>Rain, buses, and the outdoors</td>
                <td>99 B-Line, Wreck Beach stairs, IKB, Storm the Wall</td>
              </tr>
              <tr>
                <td className="font-bold"><Link href="/">Classic Rice</Link></td>
                <td>Universal college experiences, adult topics included</td>
                <td>Romance, parties, rules, relationships</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Why campus tests exist</h2>
        <p>
          The original Rice Purity Test started as a Rice University tradition, written by students for students during
          orientation season. Other schools took the idea and made it their own. A campus test works because it is a shared
          language: only people who have actually lived somewhere know that the walk up the Hill is the worst part of the day at
          UCLA, or that geese at Waterloo are not to be trifled with.
        </p>
        <p>
          That is also our rule for building them. Every edition here has 100 questions, and at least 65 of them are about things
          that only exist at that school. Generic college questions are kept to a minimum, so taking a second campus test
          actually feels different.
        </p>

        <h2>More niche tests</h2>
        <p>
          Not in college? The <Link href="/gamer-purity-test/">Gamer Purity Test</Link> swaps campus life for rage quits and RGB,
          and the <Link href="/couples-purity-test/">Couples Purity Test</Link> is all about shared milestones.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          cards={[
            { href: "/gamer-purity-test/", title: "Gamer Purity Test", desc: "100 questions for gamers.", icon: "sports_esports" },
            { href: "/2027-college-purity-report/", title: "2027 College Purity Report", desc: "Score data by age and major.", icon: "auto_stories" },
            { href: "/history/", title: "History of purity tests", desc: "From Rice in 1924 to every campus.", icon: "history" },
            { href: "/", title: "Classic Rice Purity Test", desc: "The original 100 questions.", icon: "check_circle" },
          ]}
        />
      </Article>
      <JsonLd data={articleLd({ path: page.path, headline: "College Purity Tests: Campus Editions Directory", description: page.description, datePublished: "2026-12-14", dateModified: "2026-12-14" })} />
    </main>
  );
}
