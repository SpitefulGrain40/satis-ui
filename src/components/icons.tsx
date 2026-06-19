import type { SVGProps } from "react";

const base: SVGProps<SVGSVGElement> = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

export const HomeIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M3 10.5 12 3l9 7.5" /><path d="M5 9.5V20h14V9.5" /><path d="M10 20v-6h4v6" /></svg>
);
export const FoodIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><path d="M4 12h16a8 8 0 0 1-16 0Z" /><path d="M4 12h16" /><path d="M9 4c0 1.5-1 2-1 3.5S9 9 9 9" /><path d="M13 4c0 1.5-1 2-1 3.5S13 9 13 9" /></svg>
);
export const ScheduleIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 9.5h18" /><path d="M8 3v3.5" /><path d="M16 3v3.5" /></svg>
);
export const BrainIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={1.6} {...p}><path d="M12 4.5a3 3 0 0 0-5.2-2A3 3 0 0 0 4 5.5a3 3 0 0 0-.8 5A3 3 0 0 0 5 16a3 3 0 0 0 4 2.4 3 3 0 0 0 3 0 3 3 0 0 0 4-2.4 3 3 0 0 0 1.8-5.5A3 3 0 0 0 20 5.5a3 3 0 0 0-2.8-3A3 3 0 0 0 12 4.5Z" /><path d="M12 4.5v14" /></svg>
);
export const MoreIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} {...p}><circle cx="5" cy="12" r="1.4" /><circle cx="12" cy="12" r="1.4" /><circle cx="19" cy="12" r="1.4" /></svg>
);
export const CheckIcon = (p: SVGProps<SVGSVGElement>) => (
  <svg {...base} strokeWidth={3.5} {...p}><path d="M20 6 9 17l-5-5" /></svg>
);
