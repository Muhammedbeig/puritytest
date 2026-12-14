export interface ComparisonRow {
  label: string;
  value: number | null;
  note?: string;
}

/** Bar comparison card, ported from the design's "Historical Score Comparison" block. */
export function ComparisonCard({
  title,
  subtitle,
  rows,
  userScore,
  footnote,
  id = "score-comparison",
}: {
  title: string;
  subtitle: string;
  rows: ComparisonRow[];
  userScore: number | null;
  footnote?: React.ReactNode;
  id?: string;
}) {
  const rowCls =
    "grid grid-cols-[1fr_auto] gap-x-2 gap-y-1.5 sm:grid-cols-[150px_1fr_44px] sm:items-center sm:gap-4";
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <article className="rounded-xl border border-light-outline-variant bg-light-surface-container-lowest p-5 sm:p-6">
        <header className="flex flex-col gap-1 mb-5 sm:mb-6">
          <div className="flex items-center justify-between gap-3">
            <h2
              id={`${id}-title`}
              className="font-title text-title-lg sm:font-headline sm:text-headline-md text-light-on-surface"
            >
              {title}
            </h2>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums shrink-0">
              <span className="sm:hidden">0–100</span>
              <span className="hidden sm:inline">0–100 Scale</span>
            </span>
          </div>
          <p className="font-body text-body-sm text-light-on-surface-variant">{subtitle}</p>
        </header>

        <div className="flex flex-col gap-3.5 sm:gap-4" role="list" aria-label={title}>
          {rows.map((row) => (
            <div key={row.label} className={rowCls} role="listitem">
              <span className="order-1 font-body text-body-sm sm:text-body-md text-light-on-surface">{row.label}</span>
              <span className="order-2 sm:order-3 font-mono text-mono-md text-light-on-surface text-right tabular-nums">
                {row.value == null ? "n/a" : row.value}
              </span>
              <div className="order-3 sm:order-2 col-span-2 sm:col-span-1 h-2.5 sm:h-3.5 w-full rounded-full bg-light-surface-container-low overflow-hidden">
                <div
                  className="h-full rounded-full bg-light-secondary"
                  style={{ width: `${row.value ?? 0}%` }}
                />
              </div>
            </div>
          ))}

          <div className={`pt-3 mt-1 border-t border-light-outline-variant ${rowCls}`} role="listitem">
            <span className="order-1 font-label text-label-md sm:text-label-lg text-light-primary">Your Score</span>
            <span className="order-2 sm:order-3 font-mono text-mono-lg text-light-primary text-right tabular-nums">
              {userScore == null ? "?" : userScore}
            </span>
            <div className="order-3 sm:order-2 col-span-2 sm:col-span-1 h-3 sm:h-4 w-full rounded-full bg-light-surface-variant/50 overflow-hidden">
              <div
                className="h-full rounded-full bg-light-primary transition-all duration-surface-enter ease-surface-enter"
                style={{ width: `${userScore ?? 0}%` }}
              />
            </div>
          </div>
        </div>
        {footnote ? <p className="mt-5 font-body text-body-sm text-light-on-surface-variant">{footnote}</p> : null}
      </article>
    </section>
  );
}
