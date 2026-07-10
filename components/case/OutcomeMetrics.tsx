"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { OutcomeMetric } from "@/lib/case-content";
import { EASE } from "@/lib/motion";

function Bar({ pct, accent, reduce }: { pct: number; accent: boolean; reduce: boolean }) {
  return (
    <span className="block h-1.5 w-full overflow-hidden rounded-full bg-hairline">
      <motion.span
        className={`block h-full origin-left rounded-full ${accent ? "bg-accent" : "bg-ink-faint"}`}
        style={{ width: `${pct}%` }}
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.8, ease: EASE, delay: accent ? 0.15 : 0 }}
      />
    </span>
  );
}

export function OutcomeMetrics({ metrics }: { metrics: OutcomeMetric[] }) {
  const reduce = useReducedMotion() ?? false;

  return (
    <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-2">
      {metrics.map((m, i) => (
        <div key={i} className="bg-card p-7">
          <div className="flex items-start justify-between gap-4">
            <h3 className="max-w-[26ch] font-display text-[15px] font-semibold leading-snug">
              {m.label}
            </h3>
            <b className="shrink-0 rounded-full bg-accent/12 px-3 py-1 font-display text-[13px] font-bold text-accent">
              {m.direction === "down" ? "↓" : "↑"} {m.delta.replace(/^[+−-]\s?/, "")}
            </b>
          </div>
          <div className="mt-5 space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-14 shrink-0 font-display text-[10px] uppercase tracking-[0.14em] text-ink-faint">
                Before
              </span>
              <Bar pct={m.barBefore} accent={false} reduce={reduce} />
              <span className="w-16 shrink-0 text-right font-display text-[13px] text-ink-dim">
                {m.before}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-14 shrink-0 font-display text-[10px] uppercase tracking-[0.14em] text-accent">
                After
              </span>
              <Bar pct={m.barAfter} accent reduce={reduce} />
              <span className="w-16 shrink-0 text-right font-display text-[13px] font-semibold text-ink">
                {m.after}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
