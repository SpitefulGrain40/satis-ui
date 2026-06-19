import type { ReactNode } from "react";
import { CheckIcon } from "./icons";

/** A filled success circle with a dark check — the completed-item marker. */
export function Check({ size = 24 }: { size?: number }) {
  return (
    <span className="satis-check" style={{ width: size, height: size }}>
      <CheckIcon style={{ width: size * 0.58, height: size * 0.58 }} />
    </span>
  );
}

/** A completed list item: check + label. */
export function CompletionItem({ children, done = true }: { children: ReactNode; done?: boolean }) {
  return (
    <div className="satis-completion">
      {done ? (
        <Check size={22} />
      ) : (
        <span
          style={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            border: "1.5px solid var(--satis-border)",
            flexShrink: 0,
          }}
        />
      )}
      <span style={{ color: done ? "var(--satis-text)" : "var(--satis-text-secondary)" }}>{children}</span>
    </div>
  );
}

/** Prominent "goal hit" card — filled success surface. */
export function GoalHitCard({ label = "Goal hit", value }: { label?: string; value: ReactNode }) {
  return (
    <div className="satis-goalcard">
      <div className="satis-eyebrow">{label} ✓</div>
      <div className="satis-bignum" style={{ color: "var(--satis-on-success)", marginTop: 4 }}>
        {value}
      </div>
    </div>
  );
}

/** Milestone (PR / streak record) — forest-bright card with the soft success glow. Rare. */
export function Milestone({ eyebrow = "PR ★", children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <div className="satis-milestone">
      <div className="satis-eyebrow" style={{ color: "var(--satis-success)" }}>{eyebrow}</div>
      <div className="satis-card__title" style={{ marginTop: 4 }}>{children}</div>
    </div>
  );
}
