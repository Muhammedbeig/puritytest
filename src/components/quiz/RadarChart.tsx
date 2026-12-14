export function RadarChart({
  axes,
  values,
  compareValues,
  size = 260,
}: {
  axes: string[];
  values: number[];
  compareValues?: number[];
  size?: number;
}) {
  const c = size / 2;
  const r = size / 2 - 60;
  const n = axes.length;
  const pt = (i: number, v: number) => {
    const a = (Math.PI * 2 * i) / n - Math.PI / 2;
    const rr = (Math.max(0, Math.min(100, v)) / 100) * r;
    return [c + rr * Math.cos(a), c + rr * Math.sin(a)] as const;
  };
  const poly = (vals: number[]) => vals.map((v, i) => pt(i, Math.max(v, 3)).join(",")).join(" ");

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      width="100%"
      style={{ maxWidth: size }}
      role="img"
      aria-label={`Category radar: ${axes.map((a, i) => `${a} ${values[i]}%`).join(", ")}`}
      className="mx-auto block"
    >
      {[25, 50, 75, 100].map((ring) => (
        <polygon
          key={ring}
          points={axes.map((_, i) => pt(i, ring).join(",")).join(" ")}
          fill="none"
          stroke="var(--color-light-outline-variant)"
          strokeWidth={1}
        />
      ))}
      {axes.map((_, i) => {
        const [x, y] = pt(i, 100);
        return <line key={i} x1={c} y1={c} x2={x} y2={y} stroke="var(--color-light-outline-variant)" strokeWidth={1} />;
      })}
      {compareValues ? (
        <polygon
          points={poly(compareValues)}
          fill="var(--color-light-tertiary)"
          fillOpacity={0.15}
          stroke="var(--color-light-tertiary)"
          strokeWidth={2}
          strokeDasharray="5 4"
        />
      ) : null}
      <polygon
        points={poly(values)}
        fill="var(--color-light-primary)"
        fillOpacity={0.22}
        stroke="var(--color-light-primary)"
        strokeWidth={2.5}
        strokeLinejoin="round"
      />
      {axes.map((label, i) => {
        const [x, y] = pt(i, 124);
        return (
          <text
            key={label}
            x={x}
            y={y}
            textAnchor="middle"
            dominantBaseline="middle"
            fontSize={12}
            fontWeight={700}
            fill="var(--color-light-on-surface-variant)"
            style={{ fontFamily: "var(--font-label)" }}
          >
            {label}
          </text>
        );
      })}
    </svg>
  );
}
