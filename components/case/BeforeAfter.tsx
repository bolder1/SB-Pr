import type { BeforeAfterRow } from "@/lib/case-content";
import { Reveal } from "@/components/motion/Reveal";

export function BeforeAfter({ rows }: { rows: BeforeAfterRow[] }) {
  return (
    <div className="mt-10 overflow-hidden rounded-2xl border border-hairline">
      <div className="hidden grid-cols-[1fr_1.2fr_1.2fr] gap-px bg-hairline md:grid">
        <div className="bg-raised px-6 py-3.5 font-display text-[11px] uppercase tracking-[0.16em] text-ink-faint" />
        <div className="bg-raised px-6 py-3.5 font-display text-[11px] uppercase tracking-[0.16em] text-ink-faint">
          Before
        </div>
        <div className="bg-raised px-6 py-3.5 font-display text-[11px] uppercase tracking-[0.16em] text-accent">
          After
        </div>
      </div>
      <div className="grid gap-px bg-hairline">
        {rows.map((r, i) => (
          <Reveal key={i} delayIndex={i}>
            <div className="grid grid-cols-1 gap-px bg-hairline md:grid-cols-[1fr_1.2fr_1.2fr]">
              <div className="bg-bg px-6 py-5 font-display text-[15px] font-semibold">
                {r.label}
              </div>
              <div className="bg-bg px-6 py-5 text-[14.5px] text-ink-faint">
                <span className="mr-2 font-display text-[10px] uppercase tracking-[0.14em] md:hidden">
                  Before ·
                </span>
                {r.before}
              </div>
              <div className="border-l-2 border-accent/60 bg-card px-6 py-5 text-[14.5px] text-ink">
                <span className="mr-2 font-display text-[10px] uppercase tracking-[0.14em] text-accent md:hidden">
                  After ·
                </span>
                {r.after}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
