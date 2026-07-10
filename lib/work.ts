// Typed case-study data for the homepage + (Phase 2) /work index.
// Phase 2 migrates the long-form bodies to Velite/MDX; this stays the source
// of card/index metadata. Metrics with note:"placeholder" render as "indicative".

export type WorkCategory = "Product + GTM" | "Product UI" | "Marketing Design";
export type BandToken = "accent" | "accent-strong" | "figma" | "green" | "ink";

export type Metric = { label: string; value: string; note?: "placeholder" };

export type CaseStudy = {
  index: string;
  slug: string;
  title: string;
  sub: string;
  outcome: string; // one-line, recruiter-facing (not a codename)
  category: WorkCategory;
  role: string;
  scope: string;
  platform: string;
  year: string;
  band: { from: BandToken; to: BandToken };
  tags: string[];
  metrics: Metric[];
  featured: boolean;
  order: number;
  confidential: boolean;
};

export const work: CaseStudy[] = [
  {
    index: "01",
    slug: "secureshare-for-confluence",
    title: "SecureShare for Confluence",
    sub: "End-to-end launch design — product UI, release emailer, and marketplace positioning for secure external page sharing.",
    outcome: "One-click secure sharing where the guardrails are inherited, not configured.",
    category: "Product + GTM",
    role: "Lead Product Designer",
    scope: "Product UI + GTM",
    platform: "Atlassian · Confluence",
    year: "2026",
    band: { from: "accent", to: "figma" },
    tags: ["Secure Share", "Access Governance", "Launch"],
    metrics: [
      { label: "share flow", value: "1-click", note: undefined },
      { label: "conversion paths from one emailer", value: "2 CTAs" },
      { label: "post-launch metric", value: "[X]%", note: "placeholder" },
    ],
    featured: true,
    order: 1,
    confidential: true,
  },
  {
    index: "02",
    slug: "2fa-policy-enforcement",
    title: "2FA Policy Enforcement",
    sub: "Per-user and per-group security controls that make enterprise-grade enforcement feel effortless for Atlassian admins.",
    outcome: "Surgical MFA control — per user, per group — with zero mental math for admins.",
    category: "Product UI",
    role: "Senior Product Designer",
    scope: "Product UI",
    platform: "Atlassian · Cloud & DC",
    year: "2026",
    band: { from: "accent", to: "green" },
    tags: ["MFA / 2FA", "Policy", "Enterprise"],
    metrics: [
      { label: "enforcement granularity", value: "Per-user" },
      { label: "hidden policy states", value: "0" },
      { label: "support metric", value: "[X]", note: "placeholder" },
    ],
    featured: true,
    order: 2,
    confidential: true,
  },
  {
    index: "03",
    slug: "enterprise-security-newsletter",
    title: "Enterprise Security Newsletter",
    sub: "An editorial-grade H1 newsletter system — card grids, animated stats, and event mosaics for a security-first audience.",
    outcome: "A reusable editorial system a security audience actually scrolls to the end of.",
    category: "Marketing Design",
    role: "Design Lead",
    scope: "Marketing Design System",
    platform: "Email + Figma",
    year: "2026",
    band: { from: "figma", to: "ink" },
    tags: ["Marketing", "Design System", "Email"],
    metrics: [
      { label: "reusable system", value: "1" },
      { label: "layout rebuilt in Figma", value: "100%" },
      { label: "open/click delta", value: "[X]%", note: "placeholder" },
    ],
    featured: true,
    order: 3,
    confidential: false,
  },
];

export const featuredWork = [...work]
  .filter((w) => w.featured)
  .sort((a, b) => a.order - b.order);
