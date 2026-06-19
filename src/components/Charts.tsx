/** SVG charts. Two colouring modes (see SATIS_DESIGN_SYSTEM.md §4.4):
 *  state colouring (one metric vs target) and series colouring (multiple metrics). */

const C = {
  sage: "#88aa99",
  success: "#2fce85",
  honey: "#c4a878",
  forestBright: "#2c5b3d",
  slate: "#7a93a6",
  moss: "#a8b572",
  clay: "#c4a087",
  border: "#1c2e22",
  textDim: "#4a6655",
  textSec: "#7a9e8a",
  surface: "#0e1c14",
};

/** Bar colour: forest-green baseline for hits, honey/sage below target, success for the standout only. */
function barColor(pct: number, standout: boolean): string {
  if (standout) return C.success;
  if (pct >= 100) return C.forestBright;
  if (pct <= 60) return C.sage;
  return C.honey;
}

export type BarDatum = { label: string; value: number };

export function BarChart({
  data,
  target,
  standoutIndex,
  height = 200,
}: {
  data: BarDatum[];
  target: number;
  standoutIndex?: number;
  height?: number;
}) {
  const W = 600;
  const top = 24;
  const baseline = height - 32;
  const max = Math.max(target, ...data.map((d) => d.value)) * 1.12;
  const span = baseline - top;
  const slot = W / data.length;
  const bw = slot * 0.62;
  const targetY = baseline - (target / max) * span;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={{ display: "block" }}>
      <line x1="0" y1={targetY} x2={W} y2={targetY} stroke="#c8ddd2" strokeWidth="1" strokeDasharray="4,4" opacity="0.4" />
      <text x={W - 8} y={targetY - 6} textAnchor="end" fill={C.textSec} fontSize="10">{target} target</text>
      {data.map((d, i) => {
        const h = (d.value / max) * span;
        const x = i * slot + (slot - bw) / 2;
        const y = baseline - h;
        const standout = i === standoutIndex;
        return (
          <g key={d.label}>
            <rect x={x} y={y} width={bw} height={h} rx="3" fill={barColor((d.value / target) * 100, standout)} />
            {standout && <text x={x + bw / 2} y={y - 8} textAnchor="middle" fill={C.success} fontSize="13">★</text>}
            <text x={x + bw / 2} y={baseline + 18} textAnchor="middle" fill={C.textSec} fontSize="10">{d.label}</text>
          </g>
        );
      })}
    </svg>
  );
}

function linePoints(values: number[], W: number, top: number, bottom: number, pad: number) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const range = max - min || 1;
  const step = (W - pad * 2) / (values.length - 1);
  return values.map((v, i) => ({
    x: pad + i * step,
    y: top + (1 - (v - min) / range) * (bottom - top),
  }));
}

export type TrendChartProps = {
  values: number[];
  /** Series colour token name. */
  color?: "slate" | "moss" | "clay" | "forestBright";
  labels?: string[];
  height?: number;
};

export function TrendChart({ values, color = "slate", labels, height = 200 }: TrendChartProps) {
  const W = 600;
  const stroke = C[color];
  const pts = linePoints(values, W, 18, height - 26, 30);
  const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
  const area = `${d} L ${pts[pts.length - 1].x.toFixed(1)} ${height - 10} L ${pts[0].x.toFixed(1)} ${height - 10} Z`;
  const last = pts[pts.length - 1];
  const gid = `satis-grad-${color}`;
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={{ display: "block" }}>
      <defs>
        <linearGradient id={gid} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor={stroke} stopOpacity="0.3" />
          <stop offset="100%" stopColor={stroke} stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={area} fill={`url(#${gid})`} />
      <path d={d} stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={last.x} cy={last.y} r="4" fill={stroke} stroke={C.surface} strokeWidth="2" />
      {labels && (
        <g fontSize="9" fill={C.textDim} textAnchor="middle">
          {labels.map((l, i) => (
            <text key={l} x={pts[Math.round((i * (pts.length - 1)) / (labels.length - 1))].x} y={height - 2}>{l}</text>
          ))}
        </g>
      )}
    </svg>
  );
}

export type Series = { name: string; color: "slate" | "moss" | "clay" | "forestBright"; values: number[] };

export function MultiSeriesChart({ series, height = 190 }: { series: Series[]; height?: number }) {
  const W = 600;
  const all = series.flatMap((s) => s.values);
  const min = Math.min(...all);
  const max = Math.max(...all);
  const range = max - min || 1;
  const pad = 20;
  const step = (W - pad * 2 - 60) / (series[0].values.length - 1);
  const y = (v: number) => 18 + (1 - (v - min) / range) * (height - 44);
  return (
    <svg viewBox={`0 0 ${W} ${height}`} width="100%" style={{ display: "block" }}>
      {[0.25, 0.5, 0.75].map((f) => (
        <line key={f} x1="0" y1={18 + f * (height - 44)} x2={W} y2={18 + f * (height - 44)} stroke={C.border} strokeWidth="1" strokeDasharray="2,4" />
      ))}
      {series.map((s) => {
        const stroke = C[s.color];
        const pts = s.values.map((v, i) => ({ x: pad + i * step, y: y(v) }));
        const d = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join(" ");
        const last = pts[pts.length - 1];
        return (
          <g key={s.name}>
            <path d={d} stroke={stroke} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <circle cx={last.x} cy={last.y} r="3.5" fill={stroke} />
            <text x={last.x + 8} y={last.y + 3} fill={stroke} fontSize="11">{s.name}</text>
          </g>
        );
      })}
    </svg>
  );
}
