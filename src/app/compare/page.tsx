import Link from "next/link";
import { PAGES } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { CompareTool } from "@/components/compare/CompareTool";
import { JsonLd, quizAppLd } from "@/components/JsonLd";

const page = PAGES.compare;
export const metadata = pageMeta(page, { ogTitle: "Compare Rice Purity Scores", ogSub: "Friends, couples, and creator reveals" });

const faqs: Faq[] = [
  { q: "How do I compare Rice Purity scores with friends?", a: <p>Take the test, tap Compare With a Friend on your results, and send the link. When your friend opens it and finishes the test, both of you see a side-by-side card with scores, category totals, and a verdict.</p> },
  { q: "Can my friend see my answers?", a: <p>No. The link contains only a nickname, your total score, and four category percentages. Which questions you checked is never encoded or sent anywhere.</p> },
  { q: "Does the compare tool store anything on a server?", a: <p>No. The link itself carries the data after the # sign, which browsers do not send to servers. There is no database, account, or login involved.</p> },
  { q: "Can couples use it?", a: <p>Yes. The <Link href="/couples-purity-test/">Couples Purity Test</Link> works with the same compare links, so partners can see where their milestones overlap.</p> },
  { q: "What is Streamer Mode?", a: <p>Streamer Mode blurs question text while you take the test, and Reveal Mode shows scores on a clean dark screen with a countdown. Creators can film reactions without showing explicit questions.</p> },
];

export default function ComparePage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Compare", path: page.path }]} />
      <Masthead
        eyebrow="Friends · Couples · Creators"
        eyebrowShort="Compare Tool"
        title="Compare Rice Purity Scores"
        intro={
          <>
            Settle who is more pure with a private link. No login, no answers shared. Need a score first?{" "}
            <Link href="/" className="text-light-primary underline">
              Calculate your score
            </Link>
            .
          </>
        }
      />

      <div className="w-full px-gutter-md sm:px-gutter-lg py-gutter-md sm:py-gutter-xl">
        <div className="max-w-3xl mx-auto">
          <CompareTool />
        </div>
      </div>

      <Article className="border-t border-light-outline-variant">
        <h2>How the compare tool works</h2>
        <p>
          Most purity test sites stop at a number. The fun part, though, is comparing, and doing that usually means screenshots
          of everything you checked. This tool fixes that. When you create a link, we pack your nickname, total score, and four
          category percentages into the part of the URL after the <code>#</code>. Browsers never send that part to a server, so
          the comparison happens entirely on your friend&apos;s device.
        </p>
        <ol>
          <li>Take any test on the site and open your results.</li>
          <li>Tap <strong>Compare With a Friend</strong>, add a nickname, and send the link.</li>
          <li>Your friend sees a challenge card. Your score stays hidden until they finish their own test.</li>
          <li>Once they do, both scores appear side by side with category totals and a radar overlay.</li>
          <li>They can send the result back so you see the same card.</li>
        </ol>

        <h2>For couples</h2>
        <p>
          Partners often want to know how their pasts compare without trading a full list. Category totals give a sense of the
          overlap and stay respectful. If the classic test feels like too much, take the{" "}
          <Link href="/couples-purity-test/">Couples Purity Test</Link> together instead. It is about shared milestones, not
          history.
        </p>

        <h2>For streamers and creators</h2>
        <p>
          Purity test reactions are popular video content, but the classic questions are not something platforms love to see on
          screen. Turn on Streamer Mode on the test page to blur every question while you play, or use the creator form above:
          have guests take the test off camera, enter their scores, and hit Start Reveal for a clean countdown with confetti.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          cards={[
            { href: "/", title: "Take the classic test", desc: "Then challenge a friend from your results.", icon: "check_circle" },
            { href: "/couples-purity-test/", title: "Couples Purity Test", desc: "50 relationship milestones for two.", icon: "favorite" },
            { href: "/score-meaning/", title: "What scores mean", desc: "Read your duel results properly.", icon: "bar_chart" },
            { href: "/gamer-purity-test/", title: "Gamer Purity Test", desc: "Challenge your squad.", icon: "sports_esports" },
          ]}
        />
      </Article>

      <JsonLd data={quizAppLd({ path: page.path, name: "Rice Purity Score Compare Tool", description: page.description })} />
    </main>
  );
}
