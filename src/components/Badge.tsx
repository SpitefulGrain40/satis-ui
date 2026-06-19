import type { HTMLAttributes, ReactNode } from "react";

export type BadgeTone = "success" | "sage" | "honey" | "clay" | "slate";

export type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone;
  children: ReactNode;
};

/** Small status pill. `success` = a win (NEW PR), reserved; others per semantic role. */
export function Badge({ tone = "sage", className, children, ...rest }: BadgeProps) {
  const cls = ["satis-badge", `satis-badge--${tone}`, className].filter(Boolean).join(" ");
  return (
    <span className={cls} {...rest}>
      {children}
    </span>
  );
}
