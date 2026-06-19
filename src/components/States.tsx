import type { ReactNode } from "react";

/** Empty state — title + supporting line + optional action. */
export function EmptyState({
  title,
  children,
  action,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="satis-empty">
      <div className="satis-empty__title">{title}</div>
      {children && <div style={{ fontSize: 13, lineHeight: 1.5 }}>{children}</div>}
      {action && <div style={{ marginTop: 14 }}>{action}</div>}
    </div>
  );
}

/** Shimmer skeleton block for loading states. */
export function Skeleton({
  width = "100%",
  height = 16,
  radius,
}: {
  width?: number | string;
  height?: number | string;
  radius?: number | string;
}) {
  return (
    <span
      className="satis-skeleton"
      style={{ display: "block", width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}
