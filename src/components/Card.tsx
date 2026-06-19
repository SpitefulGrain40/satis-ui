import type { HTMLAttributes, ReactNode } from "react";

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Accent/focus surface (forest-panel) — at most one per screen. */
  accent?: boolean;
  /** Optional uppercase eyebrow label. */
  eyebrow?: ReactNode;
};

export function Card({ accent, eyebrow, className, children, ...rest }: CardProps) {
  const cls = ["satis-card", accent ? "satis-card--accent" : "", className]
    .filter(Boolean)
    .join(" ");
  return (
    <div className={cls} {...rest}>
      {eyebrow != null && <div className="satis-eyebrow" style={{ marginBottom: 8 }}>{eyebrow}</div>}
      {children}
    </div>
  );
}

/** Big data figure with an optional unit; figure renders in Literata. */
export function Stat({ value, unit }: { value: ReactNode; unit?: ReactNode }) {
  return (
    <div className="satis-bignum">
      {value}
      {unit != null && <span className="satis-unit"> {unit}</span>}
    </div>
  );
}
