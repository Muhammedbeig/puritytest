import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { pageMeta } from "@/lib/meta";
import { Article, Breadcrumbs, LinkCards, Masthead } from "@/components/Content";

const page = PAGES.contact;
export const metadata = pageMeta(page, { ogTitle: "Contact Us" });

const subjects = [
  { s: "Press and data request", d: "Custom cuts of the 2027 College Purity Report, interviews, or fact-checking." },
  { s: "Correction", d: "Spotted an error in a guide or a campus test? Tell us what and where." },
  { s: "Campus suggestion", d: "Want your school added? Send 10 traditions only locals would know." },
  { s: "Creator collaboration", d: "Using Streamer Mode or the compare tool in a video? We would love to see it." },
  { s: "Feedback", d: "Bugs, ideas, or anything else." },
];

export default function ContactPage() {
  return (
    <main id="main" className="flex-1">
      <Breadcrumbs items={[{ name: "Rice Purity Test", path: "/" }, { name: "Contact", path: page.path }]} />
      <Masthead eyebrow="Press · Data · Feedback" title="Contact Us" intro="We read everything and reply to most messages within a few days." />
      <Article>
        <p>
          The fastest way to reach us is email: <a href={`mailto:${SITE.contactEmail}`}>{SITE.contactEmail}</a>. Put one of these in
          the subject line so your message gets to the right place:
        </p>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Use it for</th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((x) => (
                <tr key={x.s}>
                  <td className="font-bold whitespace-nowrap">
                    <a href={`mailto:${SITE.contactEmail}?subject=${encodeURIComponent(x.s)}`}>{x.s}</a>
                  </td>
                  <td>{x.d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>
          Please do not send us your quiz answers. We do not need them and would rather not have them. For privacy questions, see
          the <Link href="/privacy/">privacy policy</Link>.
        </p>
        <LinkCards
          cards={[
            { href: "/about/", title: "About the site", desc: "Who we are and our editorial standards.", icon: "verified" },
            { href: "/2027-college-purity-report/", title: "2027 report", desc: "Data available for citation.", icon: "auto_stories" },
          ]}
        />
      </Article>
    </main>
  );
}
