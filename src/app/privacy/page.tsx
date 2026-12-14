import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, Masthead } from "@/components/Content";
import { ClearDataButton } from "@/components/ClearDataButton";

const page = PAGES.privacy;
export const metadata = pageMeta(page, { ogTitle: "Privacy Policy" });

export default function PrivacyPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Privacy", path: page.path }]} />
      <Masthead eyebrow={`Last updated ${SITE.lastReviewed}`} title="Privacy Policy" intro="The short version: your answers never leave your browser." />
      <Article>
        <h2>Your answers</h2>
        <p>
          Every test on this site is scored by JavaScript running in your own browser. The boxes you check are never sent to our
          servers or to anyone else. We could not see your answers even if we wanted to.
        </p>

        <h2>What is saved on your device</h2>
        <p>To make the site work without accounts, we store a few things in your browser&apos;s local storage:</p>
        <ul>
          <li>Your in-progress answers, so a refresh does not wipe the test.</li>
          <li>Your past scores and dates, which power the Purity Timeline.</li>
          <li>Whether you already joined the anonymous poll, so you are not asked twice.</li>
        </ul>
        <p>This data stays on your device. You can delete all of it at any time:</p>
        <ClearDataButton />

        <h2>The optional anonymous poll</h2>
        <p>
          After the classic test you may choose to add your score to the <Link href="/2027-college-purity-report/">2027 College
          Purity Report</Link>. If you press the button, we receive your total score, your age group, and optionally your college
          major. These are added to aggregate counters (for example, &quot;one more person aged 20-21 scored 64&quot;). We do not
          store them as an individual record and they are never linked to you.
        </p>
        <p>
          To limit duplicate submissions, we create a salted, one-way hash of your network address combined with the date. It is
          kept for six hours and then deleted automatically. It is never stored with your score.
        </p>

        <h2>Share links and receipt images</h2>
        <p>
          Compare links store a nickname, a total score, and category percentages in the part of the URL after the{" "}
          <code>#</code>. Browsers do not send that part to servers. Receipt images are drawn on your device and show totals
          only.
        </p>

        <h2>Analytics and advertising</h2>
        <p>
          We may use privacy-friendly analytics (such as Cloudflare Web Analytics) that do not use cookies or track you across
          sites. If advertising is enabled, it is provided by Google AdSense, which may use cookies to show and measure ads. You
          can manage ad personalization at{" "}
          <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">
            Google Ad Settings
          </a>
          . Ads never appear beside quiz questions, and they never receive your answers.
        </p>

        <h2>Children</h2>
        <p>
          The classic test is intended for adults. We do not knowingly collect personal information from anyone, of any age,
          because we do not collect personal information at all. Younger visitors should use the{" "}
          <Link href="/clean-rice-purity-test/">Clean Rice Purity Test</Link>.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about privacy? Email <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>.
        </p>
      </Article>
    </main>
  );
}
