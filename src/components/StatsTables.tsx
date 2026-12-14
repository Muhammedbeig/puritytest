import { AGE_BRACKETS, COHORT_MIN, MAJORS, type StatsPayload } from "@/data/poll";
import { AGE_ESTIMATES, ALL_ESTIMATE, ESTIMATE_NOTE, MAJOR_ESTIMATES, cohortView, type CohortView } from "@/data/estimates";

function Basis({ v }: { v: CohortView }) {
  if (v.kind === "live") return <td className="font-mono">{v.n.toLocaleString("en-US")}</td>;
  return <td className="text-light-on-surface-variant">Estimate</td>;
}

function Cells({ v }: { v: CohortView }) {
  return (
    <>
      <td className="font-mono">{v.kind === "live" ? v.mean.toFixed(1) : Math.round(v.mean)}</td>
      <td className="font-mono">{v.median}</td>
    </>
  );
}

export function AgeTable({ stats }: { stats: StatsPayload }) {
  const all = cohortView(stats.all, ALL_ESTIMATE);
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">Average Rice Purity score by age group</caption>
        <thead>
          <tr>
            <th>Age group</th>
            <th>Responses</th>
            <th>Average</th>
            <th>Median</th>
          </tr>
        </thead>
        <tbody>
          {AGE_BRACKETS.map((a) => {
            const v = cohortView(stats.age[a.id], AGE_ESTIMATES[a.id]);
            return (
              <tr key={a.id}>
                <td className="font-bold">{a.label}</td>
                <Basis v={v} />
                <Cells v={v} />
              </tr>
            );
          })}
          <tr>
            <td className="font-bold">All ages</td>
            <Basis v={all} />
            <Cells v={all} />
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function MajorTable({ stats }: { stats: StatsPayload }) {
  const rows = MAJORS.filter((m) => m.id in MAJOR_ESTIMATES)
    .map((m) => ({ ...m, v: cohortView(stats.major[m.id], MAJOR_ESTIMATES[m.id]) }))
    .sort((a, b) => b.v.mean - a.v.mean);
  return (
    <div className="table-wrap">
      <table>
        <caption className="sr-only">Major leaderboard: average Rice Purity score by college major</caption>
        <thead>
          <tr>
            <th>Rank</th>
            <th>Major</th>
            <th>Responses</th>
            <th>Average</th>
            <th>Median</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={r.id}>
              <td className="font-mono">{i + 1}</td>
              <td className="font-bold">{r.label}</td>
              <Basis v={r.v} />
              <Cells v={r.v} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function LiveStatus({ stats }: { stats: StatsPayload }) {
  return (
    <p className="font-body text-body-sm text-light-on-surface-variant max-w-prose">
      {stats.configured && stats.all.n > 0 ? (
        <>
          {stats.all.n.toLocaleString("en-US")} anonymous opt-in responses so far. Groups with {COHORT_MIN}+ responses show live
          figures, refreshed about once an hour.{" "}
        </>
      ) : null}
      {ESTIMATE_NOTE}
    </p>
  );
}
