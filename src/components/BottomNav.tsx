import type { ReactNode } from "react";
import { HomeIcon, FoodIcon, ScheduleIcon, BrainIcon, MoreIcon } from "./icons";

export type NavItem = { id: string; label: string; icon: ReactNode };

export type BottomNavProps = {
  items?: NavItem[];
  activeId: string;
  onChange?: (id: string) => void;
};

/** Default Satis tabs. */
export const defaultNavItems: NavItem[] = [
  { id: "home", label: "Home", icon: <HomeIcon /> },
  { id: "food", label: "Food", icon: <FoodIcon /> },
  { id: "schedule", label: "Schedule", icon: <ScheduleIcon /> },
  { id: "doc", label: "Doc", icon: <BrainIcon /> },
  { id: "more", label: "More", icon: <MoreIcon /> },
];

/**
 * Bottom navigation. Active state = icon + label + cream keyline under the word
 * (three cues, never colour alone). Full tab cell is the ≥48px touch target.
 */
export function BottomNav({ items = defaultNavItems, activeId, onChange }: BottomNavProps) {
  return (
    <nav className="satis-nav" role="tablist" aria-label="Primary">
      {items.map((it) => {
        const active = it.id === activeId;
        return (
          <button
            key={it.id}
            type="button"
            role="tab"
            aria-selected={active}
            aria-current={active ? "page" : undefined}
            className={`satis-tab${active ? " satis-tab--active" : ""}`}
            onClick={() => onChange?.(it.id)}
          >
            <span className="satis-tab__ic">{it.icon}</span>
            <span className="satis-tab__name">{it.label}</span>
            <span className="satis-tab__rule" />
          </button>
        );
      })}
    </nav>
  );
}
