export type MetricType = "floor" | "ceiling";

export type ProgressBarProps = {
  /** Current value. */
  value: number;
  /** Target value. */
  target: number;
  /**
   * "floor" (more-is-better, e.g. protein): above 100% stays success.
   * "ceiling" (don't-exceed, e.g. calories): 100–105% tolerance, >105% → red.
   */
  metric?: MetricType;
  /** Bar height in px. */
  height?: number;
  className?: string;
};

/** Graduated colour by % of target. See SATIS_DESIGN_SYSTEM.md §4.8. */
export function progressColor(pct: number, metric: MetricType): string {
  if (metric === "ceiling") {
    if (pct > 105) return "var(--satis-clay-deep)";
    if (pct >= 100) return "var(--satis-success)";
  } else if (pct >= 100) {
    return "var(--satis-success)";
  }
  if (pct <= 60) return "var(--satis-sage)";
  if (pct <= 90) return "var(--satis-honey)";
  return "var(--satis-success)";
}

export function ProgressBar({
  value,
  target,
  metric = "floor",
  height = 6,
  className,
}: ProgressBarProps) {
  const pct = target > 0 ? (value / target) * 100 : 0;
  const color = progressColor(pct, metric);
  const width = Math.max(0, Math.min(100, pct));
  return (
    <div
      className={["satis-progress__track", className].filter(Boolean).join(" ")}
      style={{ height }}
      role="progressbar"
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="satis-progress__fill" style={{ width: `${width}%`, background: color }} />
    </div>
  );
}
