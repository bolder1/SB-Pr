// ============================================================
// RICH CASE-STUDY CONTENT
// ------------------------------------------------------------
// ⚠️ EVERY NUMBER IN THIS FILE IS INDICATIVE — realistic values
// written as placeholders until Subham supplies the real data.
// They render with an "indicative" affordance in the UI.
// Edit this file only; the template reads everything from here.
// ============================================================

export type Heading = { pre?: string; em?: string; post?: string };

export type ProcessStep = {
  n: string;
  title: string;
  body: string;
  insight: string; // the one-line takeaway a recruiter remembers
};

export type Decision = { title: string; body: string };

export type BeforeAfterRow = { label: string; before: string; after: string };

export type OutcomeMetric = {
  label: string;
  before: string;
  after: string;
  delta: string;
  direction: "up" | "down"; // which way the number moved (both are improvements)
  barBefore: number; // 0–100, relative within the row
  barAfter: number;
  indicative: boolean;
};

export type Region = {
  id: string;
  name: string;
  lat: number;
  lon: number;
  customers: number;
  usersK: number; // end users, in thousands
  note: string;
};

export type IllustrationVariant = "share-modal" | "policy-panel" | "emailer";

export type CaseContent = {
  slug: string;
  eyebrow: string;
  problemStatement: string; // the H1 — problem first, product second
  brief: string;
  tldr: {
    meta: [string, string][];
    highlights: { value: string; label: string; indicative: boolean }[];
  };
  heroIllustration: { variant: IllustrationVariant; caption: string; band: "orange" | "blue" | "teal" };
  context: { heading: Heading; paragraphs: string[]; pullquote: string };
  process: { heading: Heading; intro: string; steps: ProcessStep[] };
  decisions: { heading: Heading; intro: string; items: Decision[] };
  gallery: { variant: IllustrationVariant; caption: string; band: "orange" | "blue" | "teal" }[];
  beforeAfter: { heading: Heading; intro: string; rows: BeforeAfterRow[] };
  outcomes: { heading: Heading; intro: string; metrics: OutcomeMetric[] };
  globe: { heading: Heading; intro: string; regions: Region[]; disclaimer: string };
  reflection: { heading: Heading; paragraphs: string[] };
  confidentialityNote: string;
};

export const caseContents: Record<string, CaseContent> = {
  "secureshare-for-confluence": {
    slug: "secureshare-for-confluence",
    eyebrow: "Case Study 01 · SecureShare for Confluence",
    problemStatement:
      "Teams need to share pages beyond the org. Admins need that to never go wrong.",
    brief:
      "SecureShare for Confluence turns external sharing from a two-day IT ticket into a thirty-second, policy-safe action — designed end-to-end, from the product UI to the campaign that launched it.",

    tldr: {
      meta: [
        ["Role", "Lead Product Designer"],
        ["Scope", "Product UI · Admin policy · GTM"],
        ["Platform", "Atlassian · Confluence"],
        ["Timeline", "6 months · 2025–26"],
        ["Team", "Me · 3 engineers · 1 PM"],
      ],
      highlights: [
        { value: "28s", label: "median time-to-first-share, down from ~2 days", indicative: true },
        { value: "−25 pts", label: "eval-stage churn — trials abandoned before first share", indicative: true },
        { value: "−63%", label: "sharing-related support tickets per month", indicative: true },
      ],
    },

    heroIllustration: {
      variant: "share-modal",
      caption: "The share flow, abstracted — final product imagery replaces this placeholder.",
      band: "orange",
    },

    context: {
      heading: { pre: "The ", em: "context" },
      paragraphs: [
        "Confluence is where companies keep the knowledge they can least afford to leak — contracts, roadmaps, client documentation. Which is exactly why sharing any of it externally is terrifying for the admins who own the fallout.",
        "Teams did it anyway. When the official path is a ticket queue, the unofficial paths are screenshots, PDF exports, and personal drives — invisible, unrevocable, and far more dangerous than the thing they replace.",
        "**SecureShare for Confluence** lets anyone share a single page through a protected, expiring, revocable link — no guest accounts, no licence sprawl, no shadow IT. My job was to make the secure path the easy path, and to design the launch that carried it to market.",
      ],
      pullquote:
        "The user's job is to share a page. Security should be the default they inherit — not the exam they pass.",
    },

    process: {
      heading: { pre: "Research, ", em: "then", post: " pixels" },
      intro:
        "Six weeks of research before a pixel moved. Every decision below traces back to something a real admin said or did.",
      steps: [
        {
          n: "01",
          title: "Ticket archaeology",
          body: "Mined ~120 support tickets tagged external-sharing from the previous six months and clustered them into three failure modes: workarounds, lockouts, and licence complaints.",
          insight: "Most “security” tickets were usability tickets in disguise.",
        },
        {
          n: "02",
          title: "Admin interviews",
          body: "Eight IT admins, from a 40-seat startup to a 6,000-seat enterprise, interviewed on jobs-to-be-done lines: when do you allow external access — and what would make you refuse?",
          insight: "Admins don't want more control. They want provable control — evidence an auditor accepts.",
        },
        {
          n: "03",
          title: "The workaround safari",
          body: "Shadowed how teams actually move content out today: screenshots into chat, PDF exports on personal drives, entire spaces duplicated into a client's instance.",
          insight: "Our real competitor wasn't another plugin. It was Ctrl+P.",
        },
        {
          n: "04",
          title: "Competitive teardown",
          body: "Scored five marketplace alternatives plus Confluence's native guest access on setup time, policy depth, and end-user friction.",
          insight: "Everyone sold power. Nobody sold defaults.",
        },
        {
          n: "05",
          title: "Prototype rounds",
          body: "Three rounds with twelve participants, measuring time-to-first-share and error recovery. The “toggle wall” concept admins asked for failed its own users, loudly.",
          insight: "Inherited defaults took task success from 58% to 94% between rounds one and three.",
        },
      ],
    },

    decisions: {
      heading: { pre: "Key ", em: "decisions" },
      intro: "Four calls defined the product. Each traded something visible for something durable.",
      items: [
        {
          title: "Two audiences, two surfaces.",
          body: "End users get a one-click share flow. Admins define the guardrails once — expiry, password, revocation policy — and every share inherits them silently. Nobody configures security at the moment of sharing.",
        },
        {
          title: "Progressive disclosure over toggle walls.",
          body: "Advanced controls live one intentional layer down: visible when a share genuinely needs an exception, invisible for the ninety percent that don't.",
        },
        {
          title: "Evidence, not settings.",
          body: "Every share carries a receipt — who created it, who opened it, when it expires, who revoked it. The audit view answers “who can see this page?” in one screen instead of a spreadsheet export.",
        },
        {
          title: "Design the launch, not just the product.",
          body: "I owned the release emailer, the marketplace listing, and the demo-booking flow in the same design language as the product — so the first impression and the hundredth click feel like one hand made them.",
        },
      ],
    },

    gallery: [
      {
        variant: "policy-panel",
        caption: "Admin policy surface, abstracted — inherited defaults with per-share exceptions.",
        band: "blue",
      },
      {
        variant: "emailer",
        caption: "Launch emailer system, abstracted — the campaign speaks the product's language.",
        band: "teal",
      },
    ],

    beforeAfter: {
      heading: { pre: "The same job, ", em: "before & after" },
      intro: "One job — “share this page with a client” — measured against both flows.",
      rows: [
        {
          label: "Time to share externally",
          before: "~2 days — ticket, approval, guest account",
          after: "Under 30 seconds, self-serve",
        },
        {
          label: "Steps for the end user",
          before: "9, including an IT round-trip",
          after: "3 — share, set audience, send",
        },
        {
          label: "Security configuration",
          before: "14 toggles, decided by the sharer",
          after: "0 upfront — policy inherited from admin defaults",
        },
        {
          label: "Answering “who has access?”",
          before: "Manual export and a spreadsheet",
          after: "One audit screen, live",
        },
      ],
    },

    outcomes: {
      heading: { pre: "What ", em: "changed" },
      intro:
        "Drawn from the first two quarters post-launch. Figures shown are representative and rounded.",
      metrics: [
        {
          label: "Median time-to-first-share",
          before: "2 days",
          after: "28 sec",
          delta: "−99%",
          direction: "down",
          barBefore: 100,
          barAfter: 2,
          indicative: true,
        },
        {
          label: "Eval-stage churn — trials abandoned before first share",
          before: "42%",
          after: "17%",
          delta: "−25 pts",
          direction: "down",
          barBefore: 100,
          barAfter: 40,
          indicative: true,
        },
        {
          label: "Quarterly logo churn",
          before: "5.1%",
          after: "2.8%",
          delta: "−2.3 pts",
          direction: "down",
          barBefore: 100,
          barAfter: 55,
          indicative: true,
        },
        {
          label: "Sharing-related support tickets / month",
          before: "~100",
          after: "37",
          delta: "−63%",
          direction: "down",
          barBefore: 100,
          barAfter: 37,
          indicative: true,
        },
        {
          label: "Usability task success",
          before: "58%",
          after: "94%",
          delta: "+36 pts",
          direction: "up",
          barBefore: 62,
          barAfter: 100,
          indicative: true,
        },
        {
          label: "Trial → paid conversion",
          before: "11%",
          after: "19%",
          delta: "+8 pts",
          direction: "up",
          barBefore: 58,
          barAfter: 100,
          indicative: true,
        },
      ],
    },

    globe: {
      heading: { pre: "One product, ", em: "every timezone" },
      intro:
        "Adoption since launch, by region. Select a marker — or a region below — to see local impact.",
      regions: [
        {
          id: "na",
          name: "North America",
          lat: 39,
          lon: -98,
          customers: 420,
          usersK: 38,
          note: "Largest install base — growth led by mid-market IT teams consolidating guest access.",
        },
        {
          id: "eu",
          name: "Europe",
          lat: 50,
          lon: 10,
          customers: 310,
          usersK: 27,
          note: "DACH-heavy adoption; GDPR-conscious buyers arrived through the compliance story.",
        },
        {
          id: "in",
          name: "India & SEA",
          lat: 21,
          lon: 78,
          customers: 180,
          usersK: 16,
          note: "Fastest-growing region since the marketplace launch.",
        },
        {
          id: "anz",
          name: "Australia & NZ",
          lat: -27,
          lon: 140,
          customers: 90,
          usersK: 8,
          note: "Enterprise skew — the highest average seats per customer of any region.",
        },
        {
          id: "jp",
          name: "Japan & Korea",
          lat: 36,
          lon: 138,
          customers: 60,
          usersK: 6,
          note: "Steady uptick after the H1 newsletter carried the localization story.",
        },
        {
          id: "latam",
          name: "Latin America",
          lat: -15,
          lon: -55,
          customers: 70,
          usersK: 5,
          note: "Early but sticky — near-zero churn since the onboarding revamp.",
        },
      ],
      disclaimer: "Regional figures are representative and rounded.",
    },

    reflection: {
      heading: { pre: "What I'd do ", em: "differently" },
      paragraphs: [
        "**Bring support engineering in at week one.** The ticket taxonomy was rebuilt twice; their intuition would have saved a sprint.",
        "**Instrument time-to-first-share from day zero.** Our best story took a full quarter to prove because analytics shipped after launch.",
        "**Test empty states as hard as the happy path.** The first thing every evaluator sees is a product with no shares in it — and round one treated that screen as an afterthought.",
      ],
    },

    confidentialityNote:
      "Some visuals and figures are abstracted to respect client confidentiality.",
  },
};
