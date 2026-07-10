import Link from "next/link";
import type { CaseStudy } from "@/lib/work";

export function WorkCard({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group relative grid grid-cols-1 items-center gap-4 border-b border-hairline py-8 transition-[padding] duration-300 ease-signature hover:pl-5 md:grid-cols-[64px_1fr_auto_auto] md:gap-8"
    >
      <span
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-0 w-0 bg-gradient-to-r from-accent/[0.07] to-transparent transition-[width] duration-300 ease-signature group-hover:w-full"
      />
      {/* Figma-style selection frame — appears on hover like selecting a frame on the canvas */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-1 hidden opacity-0 transition-opacity duration-200 group-hover:opacity-100 md:block"
      >
        <span className="absolute inset-0 rounded-[2px] border border-figma/80" />
        <span className="absolute -left-1 -top-1 h-2 w-2 border-[1.5px] border-figma bg-white" />
        <span className="absolute -right-1 -top-1 h-2 w-2 border-[1.5px] border-figma bg-white" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border-[1.5px] border-figma bg-white" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border-[1.5px] border-figma bg-white" />
        <span className="absolute left-3 top-0 z-10 -translate-y-1/2 rounded-[3px] bg-figma px-1.5 py-0.5 font-display text-[10px] font-semibold text-white">
          Frame {study.index}
        </span>
      </span>
      <span className="relative hidden font-serif text-xl italic text-ink-faint md:block">
        {study.index}
      </span>
      <div className="relative">
        <h3 className="font-display text-[clamp(22px,3vw,34px)] font-semibold tracking-[-0.01em] transition-colors group-hover:text-accent">
          {study.title}
        </h3>
        <p className="mt-2 max-w-xl text-[15px] text-ink-dim">{study.outcome}</p>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
          {study.tags.map((t) => (
            <span
              key={t}
              className="font-display text-[11px] uppercase tracking-[0.08em] text-ink-faint"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
      <span className="relative hidden md:block">
        <span className="inline-flex whitespace-nowrap rounded-full border border-hairline px-4 py-2 font-display text-[11px] uppercase tracking-[0.1em] text-ink-dim transition-colors group-hover:border-accent group-hover:text-accent">
          {study.category}
        </span>
      </span>
      <span
        aria-hidden
        className="relative hidden -translate-x-2 font-display text-2xl text-ink-faint opacity-0 transition-all duration-300 ease-signature group-hover:translate-x-0 group-hover:text-accent group-hover:opacity-100 md:block"
      >
        →
      </span>
    </Link>
  );
}
