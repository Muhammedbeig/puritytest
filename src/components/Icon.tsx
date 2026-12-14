/**
 * Material Symbols icon, matching the design files. Every name used here must be
 * listed in ICON_NAMES so the subsetted icon font includes it.
 */
export const ICON_NAMES = [
  "arrow_forward",
  "arrow_upward",
  "auto_stories",
  "bar_chart",
  "calendar_month",
  "check_circle",
  "close",
  "content_copy",
  "download",
  "family_restroom",
  "favorite",
  "group",
  "history",
  "insights",
  "lock",
  "school",
  "share",
  "shield",
  "sports_esports",
  "timer",
  "verified",
  "visibility",
  "visibility_off",
].sort();

export function Icon({
  name,
  className = "",
  filled = false,
}: {
  name: (typeof ICON_NAMES)[number];
  className?: string;
  filled?: boolean;
}) {
  return (
    <span
      className={`material-symbols-outlined ${className}`}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
      aria-hidden="true"
    >
      {name}
    </span>
  );
}
