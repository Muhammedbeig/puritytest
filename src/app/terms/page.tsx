import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, Masthead } from "@/components/Content";

const page = PAGES.terms;
export const metadata = pageMeta(page, { ogTitle: "Terms of Use" });

export default function TermsPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Terms", path: page.path }]} />
      <Masthead eyebrow={`Last updated ${SITE.lastReviewed}`} title="Terms of Use" intro="Plain-language rules for using the site." />
      <Article>
        <h2>Entertainment only</h2>
        <p>
          Every test on {SITE.name} is a game. Scores are not medical, psychological, legal, or moral assessments, and they should
          not be used to make decisions about anyone.
        </p>
        <h2>Age guidance</h2>
        <p>
          The classic Rice Purity Test covers adult topics and is intended for people 18 and over. The clean, gamer, couples, and
          campus editions are written to be PG-13. See the <Link href="/parents-safety-guide/">parents guide</Link> for details.
        </p>
        <h2>Acceptable use</h2>
        <ul>
          <li>Do not use the site to pressure, shame, or harass anyone about their score.</li>
          <li>Do not submit false data to the anonymous poll on purpose or try to automate submissions.</li>
          <li>Do not scrape the site in a way that disrupts it for others.</li>
        </ul>
        <h2>Independence and trademarks</h2>
        <p>{SITE.disclaimer} Campus editions are fan-made and are not affiliated with or endorsed by the universities they mention. All trademarks belong to their owners.</p>
        <h2>No warranty</h2>
        <p>
          The site is provided as is. We work hard to keep it accurate and available, but we cannot guarantee it will always be
          error-free or online.
        </p>
        <h2>Changes</h2>
        <p>We may update these terms. The date at the top shows the latest version.</p>
        <p>
          Questions? Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </Article>
    </main>
  );
}
