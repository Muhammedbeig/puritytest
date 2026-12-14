import Link from "next/link";
import { PAGES, SITE } from "@/data/site";
import { Icon } from "./Icon";
import { ScrollTopButton } from "./ScrollTopButton";

const NAV = [
  { page: PAGES.scoreMeaning, short: "Meaning" },
  { page: PAGES.averageScore, short: "Average" },
  { page: PAGES.compare, short: "Compare" },
  { page: PAGES.clean, short: "Clean" },
];

export function SiteHeader() {
  return (
    <div className="w-full bg-light-surface border-b border-light-outline-variant">
      <nav
        aria-label="Primary"
        className="max-w-3xl mx-auto h-12 px-gutter-md sm:px-gutter-lg flex items-center gap-2 sm:gap-4"
      >
        <Link
          href="/"
          className="flex items-center gap-1.5 shrink-0 font-label text-label-lg text-light-on-surface hover:text-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded-sm"
        >
          <Icon name="verified" filled className="text-light-primary text-title-lg" />
          <span className="hidden sm:inline">Real Rice Purity Test</span>
          <span className="sm:hidden">RealRPT</span>
        </Link>
        <ul className="flex items-center gap-0.5 sm:gap-1 overflow-x-auto no-scrollbar ml-auto -mr-2 [scrollbar-width:none]">
          {NAV.map(({ page: p, short }) => (
            <li key={p.path} className="shrink-0">
              <Link
                href={p.path}
                className="inline-flex items-center px-1.5 sm:px-2.5 py-1.5 rounded-full font-label text-label-md text-light-on-surface-variant hover:bg-light-surface-container-low hover:text-light-on-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary transition-colors duration-state-change"
              >
                <span className="sm:hidden">{short}</span>
                <span className="hidden sm:inline">{p.navLabel}</span>
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

const FOOTER_LINKS = [PAGES.history, PAGES.parents, PAGES.about, PAGES.privacy, PAGES.contact];

export function SiteFooter() {
  return (
    <footer className="w-full border-t border-light-outline-variant bg-light-surface py-6 px-gutter-md sm:px-gutter-lg mt-auto">
      <div className="max-w-3xl mx-auto flex flex-col gap-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-body-sm text-light-on-surface-variant">
            Rice Purity Test · 100 Questions · Calculated locally in your browser
          </p>
          <ScrollTopButton />
        </div>
        <ul className="flex flex-wrap gap-x-4 gap-y-2">
          {FOOTER_LINKS.map((p) => (
            <li key={p.path}>
              <Link
                href={p.path}
                className="font-label text-label-md text-light-on-surface-variant hover:text-light-primary hover:underline"
              >
                {p.navLabel}
              </Link>
            </li>
          ))}
        </ul>
        <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose text-pretty">
          {SITE.disclaimer} For entertainment only. Not a medical, psychological, or moral assessment.
          © {new Date(SITE.lastReviewed).getFullYear()} {SITE.name}.
        </p>
      </div>
    </footer>
  );
}
