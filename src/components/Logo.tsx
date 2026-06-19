import type { CSSProperties } from "react";

export type WordmarkProps = {
  /** Font size in px for the wordmark. */
  size?: number;
  /** Brand sage (default) or forest (for light backgrounds). */
  tone?: "sage" | "forest";
  className?: string;
};

/**
 * The Satis wordmark — "Satis." in Literata 600, title case, with the full stop
 * and the keyline under the leading S.
 */
export function Wordmark({ size = 48, tone = "sage", className }: WordmarkProps) {
  const color = tone === "forest" ? "var(--satis-forest, #0e1c14)" : "var(--satis-sage)";
  const tracking = Math.round(size * 0.15);
  const style: CSSProperties = { fontSize: size, letterSpacing: tracking, color };
  const ruleStyle: CSSProperties = {
    bottom: -Math.round(size * 0.12),
    width: "64%",
    height: Math.max(1.5, size * 0.03),
  };
  return (
    <span className={["satis-wordmark", className].filter(Boolean).join(" ")} style={style} aria-label="Satis.">
      <span className="satis-wordmark__lead" style={{ marginRight: tracking }}>
        S<span className="satis-wordmark__rule" style={ruleStyle} />
      </span>
      atis
      <span style={{ marginLeft: -Math.round(tracking * 0.7) }}>.</span>
    </span>
  );
}

export type MarkProps = {
  /** Container size in px. */
  size?: number;
  /** Primary = inverted (sage container, forest S). Alt = forest container, sage S. */
  variant?: "primary" | "alt";
  className?: string;
};

/** The Satis app-icon mark — a single Literata "S" with a keyline, in a rounded square. */
export function Mark({ size = 96, variant = "primary", className }: MarkProps) {
  const bg = variant === "primary" ? "var(--satis-sage)" : "var(--satis-surface)";
  const fg = variant === "primary" ? "var(--satis-on-success)" : "var(--satis-sage)";
  const pb = size * 0.18;
  return (
    <span
      className={["satis-mark", className].filter(Boolean).join(" ")}
      style={{ width: size, height: size, background: bg }}
      role="img"
      aria-label="Satis"
    >
      <span className="satis-mark__s" style={{ fontSize: size * 0.625, color: fg, paddingBottom: pb }}>
        S
        <span
          className="satis-mark__rule"
          style={{ bottom: pb * 0.47, width: "60%", height: Math.max(1.5, size * 0.02) }}
        />
      </span>
    </span>
  );
}
