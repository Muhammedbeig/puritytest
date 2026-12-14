import Link from "next/link";
import type { ReactNode } from "react";
import { Icon } from "./Icon";
import { JsonLd, breadcrumbLd } from "./JsonLd";

/** Editorial masthead from the design, shared by quiz and guide pages. */
export function Masthead({
  eyebrow,
  eyebrowShort,
  title,
  intro,
  jump,
  children,
}: {
  eyebrow: string;
  eyebrowShort?: string;
  title: string;
  intro: ReactNode;
  jump?: { href: string; label: string; short?: string };
  children?: ReactNode;
}) {
  return (
    <header className="w-full border-b border-light-outline-variant bg-light-surface pt-6 pb-4 px-gutter-md sm:pt-8 sm:pb-6 sm:px-gutter-lg">
      <div className="max-w-3xl mx-auto flex flex-col gap-2 sm:gap-3">
        <div className="flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2 sm:gap-2.5">
            <Icon name="verified" filled className="text-light-primary text-title-md sm:text-title-lg" />
            <span className="font-label text-label-md text-light-on-surface-variant uppercase tracking-wider">
              {eyebrowShort ? (
                <>
                  <span className="sm:hidden">{eyebrowShort}</span>
                  <span className="hidden sm:inline">{eyebrow}</span>
                </>
              ) : (
                eyebrow
              )}
            </span>
          </div>
          {jump ? (
            <a
              href={jump.href}
              className="font-label text-label-md text-light-primary hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
            >
              {jump.short ? (
                <>
                  <span className="sm:hidden">{jump.short}</span>
                  <span className="hidden sm:inline">{jump.label}</span>
                </>
              ) : (
                jump.label
              )}
            </a>
          ) : null}
        </div>
        <h1 className="font-display text-display-lg-mobile sm:text-display-lg text-light-on-surface text-balance">{title}</h1>
        <div className="font-body text-body-sm sm:text-body-lg text-light-on-surface-variant max-w-prose text-pretty">{intro}</div>
        {children}
      </div>
    </header>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <nav aria-label="Breadcrumb" className="max-w-3xl mx-auto px-gutter-md sm:px-gutter-lg pt-4">
        <ol className="flex flex-wrap items-center gap-1.5 font-label text-label-md text-light-on-surface-variant">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-1.5">
              {i > 0 ? <span aria-hidden="true">/</span> : null}
              {i < items.length - 1 ? (
                <Link href={it.path} className="hover:text-light-primary hover:underline">
                  {it.name}
                </Link>
              ) : (
                <span aria-current="page" className="text-light-on-surface">
                  {it.name}
                </span>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbLd(items)} />
    </>
  );
}

/** Main column for long-form guide content. */
export function Article({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`w-full px-gutter-md sm:px-gutter-lg py-gutter-lg sm:py-gutter-xl ${className}`}>
      <div className="max-w-3xl mx-auto prose-rpt">{children}</div>
    </div>
  );
}

/** 40-60 word direct answer box placed right under the H1 for featured snippets and AI Overviews. */
export function DirectAnswer({ label = "Quick answer", children }: { label?: string; children: ReactNode }) {
  return (
    <div className="not-prose rounded-xl border border-light-outline-variant bg-light-surface-container-low p-5 sm:p-6">
      <p className="font-label text-label-md text-light-primary uppercase tracking-wider mb-2">{label}</p>
      <div className="font-body text-body-lg text-light-on-surface text-pretty">{children}</div>
    </div>
  );
}

export function Callout({ icon = "shield", title, children }: { icon?: string; title: string; children: ReactNode }) {
  return (
    <aside className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6 flex gap-4">
      <Icon name={icon} className="text-light-primary text-headline-md shrink-0" />
      <div className="flex flex-col gap-1.5">
        <p className="font-title text-title-md text-light-on-surface">{title}</p>
        <div className="font-body text-body-md text-light-on-surface-variant">{children}</div>
      </div>
    </aside>
  );
}

export interface Faq {
  q: string;
  a: ReactNode;
}

/** Visible FAQ list. FAQPage rich results were retired, so no FAQPage schema is emitted. */
export function FaqList({ faqs, title = "Frequently asked questions" }: { faqs: Faq[]; title?: string }) {
  return (
    <section aria-labelledby="faq-title">
      <h2 id="faq-title">{title}</h2>
      <div className="mt-4 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest divide-y divide-light-outline-variant overflow-hidden">
        {faqs.map((f) => (
          <details key={f.q} className="group px-5 py-4 open:bg-light-surface-container-low/50">
            <summary className="cursor-pointer list-none flex items-start justify-between gap-4 font-title text-title-md text-light-on-surface">
              <h3 className="font-title text-title-md mt-0!">{f.q}</h3>
              <span aria-hidden="true" className="font-mono text-mono-lg text-light-primary group-open:rotate-45 transition-transform duration-state-change">
                +
              </span>
            </summary>
            <div className="mt-2 font-body text-body-md text-light-on-surface-variant [&>p+p]:mt-2">{f.a}</div>
          </details>
        ))}
      </div>
    </section>
  );
}

export interface LinkCard {
  href: string;
  title: string;
  desc: string;
  icon: string;
}

export function LinkCards({ cards, title }: { cards: LinkCard[]; title?: string }) {
  return (
    <section aria-label={title || "Related pages"}>
      {title ? <h2>{title}</h2> : null}
      <ul className="mt-4 grid sm:grid-cols-2 gap-3 list-none! pl-0!">
        {cards.map((c) => (
          <li key={c.href} className="mt-0!">
            <Link
              href={c.href}
              className="no-underline! h-full flex gap-3 rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-4 hover:bg-light-surface-container-low hover:border-light-outline transition-colors duration-state-change"
            >
              <Icon name={c.icon} className="text-light-primary text-title-lg shrink-0" />
              <span className="flex flex-col gap-0.5">
                <span className="font-title text-title-md text-light-on-surface">{c.title}</span>
                <span className="font-body text-body-sm text-light-on-surface-variant">{c.desc}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Byline({ updated }: { updated: string }) {
  const d = new Date(updated + "T12:00:00Z").toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
  return (
    <p className="font-label text-label-md text-light-on-surface-variant">
      By the Real Rice Purity Test editorial team · Updated <time dateTime={updated}>{d}</time> ·{" "}
      <Link href="/about/#editorial-standards" className="underline hover:text-light-primary">
        Editorial standards
      </Link>
    </p>
  );
}
