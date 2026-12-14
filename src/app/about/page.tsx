import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, LinkCards, Masthead } from "@/components/Content";

const page = PAGES.about;
export const metadata = pageMeta(page, { ogTitle: "About Real Rice Purity Test" });

export default function AboutPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "About", path: page.path }]} />
      <Masthead
        eyebrow="About Us"
        title="About Real Rice Purity Test"
        intro="A fast, private, independent home for the classic purity test and its modern spin-offs."
      />
      <Article>
        <h2>What this site is</h2>
        <p>
          {SITE.name} is an independent site built around the classic 100-question purity checklist that began in The Rice
          Thresher student newspaper in 1924. We wanted a version that loads instantly on a phone, works inside TikTok and
          Instagram browsers, respects privacy by default, and explains what scores actually mean instead of leaving people
          guessing.
        </p>
        <p>{SITE.disclaimer}</p>

        <h2>How scores are calculated</h2>
        <p>
          The math is deliberately simple. Each test starts at 100. On 100-question tests, every checked item subtracts one
          point. On shorter tests, each item is worth an equal share so the result is still on a 0 to 100 scale. Category
          breakdowns count how many items in each group you checked. Nothing is weighted or hidden.
        </p>

        <h2 id="editorial-standards">Editorial standards</h2>
        <ul>
          <li>
            <strong>No invented statistics.</strong> Every number is either sourced (and we say how confident we are in the
            source) or comes from our own anonymous opt-in data with the sample size shown.
          </li>
          <li>
            <strong>Unverified claims are labeled.</strong> The widely quoted 61.46 average is a good example: we cite it, explain
            where it comes from, and say plainly that we could not check the original report.
          </li>
          <li>
            <strong>Clean by default.</strong> Guides are written to be readable by a parent or teacher. Only the classic test
            itself contains adult questions.
          </li>
          <li>
            <strong>Campus tests are researched.</strong> At least 65 of every 100 campus questions refer to real places,
            courses, or traditions at that school.
          </li>
          <li>
            <strong>Corrections are welcome.</strong> If something is wrong, <Link href="/contact/">tell us</Link> and we will fix
            it and update the date on the page.
          </li>
        </ul>

        <h2>Privacy</h2>
        <p>
          No accounts, no emails, no uploaded answers. Read the <Link href="/privacy/">privacy policy</Link> for exactly what is
          stored on your device and what the optional anonymous poll collects.
        </p>

        <h2>Our sources</h2>
        <p>
          Historical details on the <Link href="/history/">history page</Link> are drawn from the digitized Rice Thresher archive
          and the sourced Wikipedia article on purity tests, which references the original 1924 and 1988 Thresher issues and the
          folklore collection of Alan Dundes and Carl Pagter.
        </p>

        <LinkCards
          cards={[
            { href: "/", title: "Take the test", desc: "The classic 100 questions.", icon: "check_circle" },
            { href: "/contact/", title: "Contact", desc: "Press, data, corrections.", icon: "share" },
            { href: "/terms/", title: "Terms of use", desc: "Plain-language rules.", icon: "verified" },
            { href: "/history/", title: "History", desc: "From 1924 to today.", icon: "history" },
          ]}
        />
      </Article>
    </main>
  );
}
