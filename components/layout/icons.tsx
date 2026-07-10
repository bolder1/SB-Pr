import type { ReactNode } from "react";

const props = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "h-[18px] w-[18px]",
};

export const navIcons: Record<string, ReactNode> = {
  home: (
    <svg {...props} aria-hidden>
      <path d="M4 3l7 17 2.5-7 7-2.5z" />
    </svg>
  ),
  work: (
    <svg {...props} aria-hidden>
      <path d="M6 3v18M18 3v18M3 6h18M3 18h18" />
    </svg>
  ),
  about: (
    <svg {...props} aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 21c0-4 3.5-6.5 8-6.5s8 2.5 8 6.5" />
    </svg>
  ),
  play: (
    <svg {...props} aria-hidden>
      <path d="M7 5l12 7-12 7z" />
    </svg>
  ),
  contact: (
    <svg {...props} aria-hidden>
      <path d="M21 11.5a8.5 8.5 0 01-8.5 8.5c-1.5 0-3-.4-4.2-1.1L3 20l1.1-5.3A8.4 8.4 0 013 11.5 8.5 8.5 0 0112 3a8.5 8.5 0 019 8.5z" />
    </svg>
  ),
};
