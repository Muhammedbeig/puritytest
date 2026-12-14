import Link from "next/link";
import { PAGES } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, Byline, Callout, DirectAnswer, FaqList, LinkCards, Masthead, type Faq } from "@/components/Content";
import { JsonLd, articleLd } from "@/components/JsonLd";

const page = PAGES.parents;
export const metadata = pageMeta(page, { ogTitle: "Is the Rice Purity Test Safe?", ogSub: "A calm guide for parents and teachers", type: "article" });

const faqs: Faq[] = [
  { q: "What age is the Rice Purity Test for?", a: <p>The classic version was written by and for college students and covers adult topics, so it is best suited to adults 18 and over. For younger teens, the <Link href="/clean-rice-purity-test/">Clean Rice Purity Test</Link> is the better choice.</p> },
  { q: "Does the Rice Purity Test collect personal information?", a: <p>On this site, no. Answers are scored inside the browser and are never uploaded. There is no account and no email. An optional anonymous poll sends only a total score, age group, and major, and only if the user presses the button.</p> },
  { q: "Can the test be used to pressure teens?", a: <p>It can, which is the main real risk. Some teens feel they should lower their score to fit in, or get teased for a high one. Talking about that dynamic openly is more useful than banning the quiz.</p> },
  { q: "Is the clean version appropriate for school?", a: <p>Yes. The 75 clean questions cover crushes, friendships, screen time, curfews, and harmless mischief. Teachers sometimes use it as a lighthearted icebreaker, though it still touches on rule-breaking, so preview it first.</p> },
  { q: "Should I be worried if my teen took the classic test?", a: <p>Usually not. Most teens take it out of curiosity because friends are talking about it. Use it as an opening for a calm conversation rather than a reason for alarm.</p> },
];

export default function ParentsGuidePage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Parents Guide", path: page.path }]} />
      <Masthead
        eyebrow="For Parents & Teachers"
        title="Is the Rice Purity Test Safe for Kids?"
        intro="What the quiz asks, what happens to answers, who it is suitable for, and how to talk about it with a teenager without making it weird."
      >
        <Byline updated="2026-12-14" />
      </Masthead>

      <Article>
        <DirectAnswer>
          The classic Rice Purity Test is designed for adults and college students. It includes questions about sex, alcohol, drugs,
          and run-ins with police, so it is not suitable for children. It is not dangerous to take, and on this site answers never
          leave the device. Younger teens should use the Clean Rice Purity Test.
        </DirectAnswer>

        <h2>What the test actually asks</h2>
        <p>
          The test is a checklist of 100 &quot;have you ever&quot; questions. The first block is about dating and kissing, the middle
          covers drinking, drugs, school discipline, and police, and the second half is about sexual experiences. Nothing is
          graphic in the sense of images or stories, but the wording is frank and written for a college audience.
        </p>
        <p>
          It is a game, not a diagnostic tool. It does not measure morality, maturity, or mental health, and the score has no
          meaning outside of comparing with friends.
        </p>

        <h2>Why teens are taking it</h2>
        <p>
          Mostly because of TikTok and group chats. Every few months the test trends again, and teens see older siblings, creators,
          and classmates posting their scores. For most, it is curiosity and the wish not to be left out of a conversation. Some
          use it to look grown-up; others use it to show they are not.
        </p>

        <h2>The real risks, ranked honestly</h2>
        <ul>
          <li>
            <strong>Social pressure.</strong> The biggest risk. A teen might feel their score is &quot;too high&quot; and feel pressure to
            change it, or be teased by friends who compare numbers.
          </li>
          <li>
            <strong>Exposure to adult topics.</strong> The questions name things a younger child may not have heard of. It is
            text, not imagery, but it can prompt questions they look up elsewhere.
          </li>
          <li>
            <strong>Privacy on other sites.</strong> Some quiz sites ask for an email, an account, or a phone number to see
            results. That is unnecessary and worth avoiding.
          </li>
          <li>
            <strong>Shared screenshots.</strong> A screenshot of answers can travel further than intended. Score cards that only
            show totals are safer than lists of checked items.
          </li>
        </ul>

        <h2>How this site handles privacy</h2>
        <p>
          We built the site so a parent could audit it in five minutes. Scoring happens in the browser. There are no accounts and
          no email capture. Progress and past scores are stored only in that browser&apos;s local storage and can be cleared at any
          time from the <Link href="/privacy/">privacy page</Link>. Share links and receipt images contain totals and category
          numbers only, never which questions were checked. The optional anonymous poll adds a score to an age group counter and
          nothing else.
        </p>

        <h2>Choosing the right version</h2>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Version</th>
                <th>Best for</th>
                <th>Content</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="font-bold">
                  <Link href="/clean-rice-purity-test/">Clean Rice Purity Test</Link>
                </td>
                <td>Teens, classrooms, youth groups</td>
                <td>75 PG-13 questions: crushes, friends, screens, curfews, harmless adventures</td>
              </tr>
              <tr>
                <td className="font-bold">
                  <Link href="/gamer-purity-test/">Gamer Purity Test</Link>
                </td>
                <td>Gamers of any age</td>
                <td>100 questions about gaming habits, online life, and streaming</td>
              </tr>
              <tr>
                <td className="font-bold">
                  <Link href="/college-purity-tests/">College editions</Link>
                </td>
                <td>High school seniors and college students</td>
                <td>Campus traditions, food, and student life; no explicit items</td>
              </tr>
              <tr>
                <td className="font-bold">
                  <Link href="/">Classic Rice Purity Test</Link>
                </td>
                <td>Adults 18+</td>
                <td>The traditional 100 questions, including adult topics</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>How to talk about it with your teen</h2>
        <p>
          The most effective approach is curiosity, not interrogation. Asking &quot;What did you think of it?&quot; usually works
          better than &quot;What was your score?&quot; A few ideas that parents and school counselors commonly suggest:
        </p>
        <ol>
          <li>Ask what their friends are saying about it before sharing your own view.</li>
          <li>Point out that the score measures opportunities, not character, and that a high score is not something to fix.</li>
          <li>Use one of the milder questions as a way into a real conversation about relationships, alcohol, or peer pressure.</li>
          <li>Agree that screenshots of individual answers stay private, even among close friends.</li>
          <li>If they want to take a version together, try the clean edition as a family game. It usually ends in laughing.</li>
        </ol>

        <Callout icon="shield" title="If a quiz conversation reveals something serious">
          Occasionally a teen&apos;s reaction hints at something beyond curiosity, such as pressure from a partner or substance use.
          Stay calm, listen first, and involve a school counselor or family doctor if you need support. In an emergency, contact
          local emergency services.
        </Callout>

        <h2>For teachers and youth leaders</h2>
        <p>
          The classic test does not belong in a classroom. The clean edition can work as an icebreaker with older teens if you
          preview it, let students opt out, and never ask anyone to share their score aloud. Comparing totals anonymously, for
          example on a show of hands within a range, keeps it fun without putting anyone on the spot.
        </p>

        <FaqList faqs={faqs} />

        <LinkCards
          title="Helpful links"
          cards={[
            { href: "/clean-rice-purity-test/", title: "Clean Rice Purity Test", desc: "75 school-safe questions for teens.", icon: "shield" },
            { href: "/privacy/", title: "Privacy policy", desc: "Exactly what is stored and how to delete it.", icon: "lock" },
            { href: "/history/", title: "Where the test came from", desc: "The 1924 newspaper origin story.", icon: "history" },
            { href: "/score-meaning/", title: "What scores mean", desc: "A calm explanation of every tier.", icon: "bar_chart" },
          ]}
        />
      </Article>

      <JsonLd
        data={articleLd({ path: page.path, headline: "Is the Rice Purity Test Safe for Kids? A Guide for Parents", description: page.description, datePublished: "2026-12-14", dateModified: "2026-12-14" })}
      />
    </main>
  );
}
