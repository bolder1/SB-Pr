import type { CaseContent } from "@/lib/case-content";

export function TldrBox({ tldr }: { tldr: CaseContent["tldr"] }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-hairline">
      <div className="grid grid-cols-2 gap-px bg-hairline md:grid-cols-5">
        {tldr.meta.map(([k, v]) => (
          <div key={k} className="bg-raised p-5">
            <dt className="mb-1.5 font-display text-[11px] uppercase tracking-[0.16em] text-ink-faint">
              {k}
            </dt>
            <dd className="text-[14.5px] leading-snug">{v}</dd>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 gap-px border-t border-hairline bg-hairline sm:grid-cols-3">
        {tldr.highlights.map((h, i) => (
          <div key={i} className="bg-card p-6">
            <b className="font-display text-[clamp(26px,2.8vw,34px)] font-bold tracking-[-0.02em] text-accent">
              {h.value}
            </b>
            <p className="mt-1.5 text-[13.5px] leading-snug text-ink-dim">{h.label}</p>
          </div>
        ))}
      </div>
      <p className="border-t border-hairline bg-card px-6 py-3 text-right text-[11.5px] text-ink-faint">
        Figures shown are representative.
      </p>
    </div>
  );
}
