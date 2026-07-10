# Subham — Portfolio

A premium, recruiter-facing portfolio for a Senior Product Designer (enterprise SaaS / security).
Dark editorial aesthetic with an ambient WebGL background, built to be fast, clean, and self-hostable.

**Concept "Working File":** the taste of a design file at rest — the Figma idea survives only as a
bottom toolbar-as-nav and a comment-pin easter egg. The work is the product; the shader is atmosphere.

## Stack

- **Next.js 15** (App Router, TypeScript) — static-first, deploys to Vercel
- **React Three Fiber + three.js** — an ambient-only shader background (no 3D models), code-split & capability-gated
- **Tailwind CSS v4** — CSS-first design tokens (`@theme` in `app/globals.css`)
- **Framer Motion** — restrained, `prefers-reduced-motion`-aware reveals
- **Zustand** — lightweight bridge from pointer/scroll → shader uniforms
- **Self-hosted fonts** via `@fontsource` (Space Grotesk / Instrument Serif / Inter) — no Google Fonts request

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run build && npm start   # production build + serve
```

## Structure

```
app/                 routes: / , /work , /work/[slug] , /about , /play  + sitemap/robots/not-found
components/
  home/              homepage sections (Hero → Contact)
  layout/            BottomToolbar (nav), ContactFooter, CommentPin, SkipLink
  webgl/             AmbientBackground (gate + CSS fallback), AmbientCanvas, shaders
  motion/            Reveal, CountUp, Marquee
  play/              DesignersEye (the mini-game)
  ui/                Container, Section, Tag, LinkButton
lib/                 site.ts, nav.ts, work.ts (case data), tokens.ts, motion.ts, store.ts, hooks/
```

## Accessibility & performance

- Single accent, WCAG-minded contrast on a dark theme, visible focus rings, skip link, semantic landmarks.
- Ambient canvas: clamped DPR `[1,1.5]`, pauses when the tab is hidden, renders one static frame under
  reduced motion, and falls back to a pure-CSS gradient on low-end / no-WebGL / mobile / coarse-pointer.
- WebGL/three.js is `dynamic(ssr:false)` — never in the initial load and never downloaded on the fallback path.

## Before going live (placeholders to replace)

- `lib/site.ts` — `email`, `url`, `socials.linkedin`, `socials.dribbble`
- `public/subham-resume.pdf` — add a real text-based resume (linked from Contact + footer)
- `lib/work.ts` — replace `[X]%` / `[X]` metrics (marked `note: "placeholder"`, shown as "indicative")

## Roadmap

- **Phase 1 (done):** homepage to near-beta + supporting routes.
- **Phase 2:** migrate case studies to Velite/MDX and write ONE deep case study end-to-end.
- **Phase 3:** resume PDF, polish, SEO/OG image, optional Lenis smooth scroll, perf/a11y hardening.

## Deploy

Push to GitHub, import the repo on [Vercel](https://vercel.com/new) — zero config. Set a custom domain and
update `site.url` in `lib/site.ts` for correct metadata/sitemap.
