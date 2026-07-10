import type { Decision } from "@/lib/case-content";
import { Reveal } from "@/components/motion/Reveal";

export function DecisionList({ items }: { items: Decision[] }) {
  return (
    <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
      {items.map((d, i) => (
        <Reveal key={i} delayIndex={i % 2} className="group bg-bg p-8 transition-colors duration-300 hover:bg-raised">
          <div className="mb-4 font-serif text-3xl italic leading-none text-ink-faint transition-colors duration-300 group-hover:text-accent">
            {String(i + 1).padStart(2, "0")}
          </div>
          <h3 className="mb-2.5 font-display text-lg font-semibold">{d.title}</h3>
          <p className="text-[15px] leading-relaxed text-ink-dim">{d.body}</p>
        </Reveal>
      ))}
    </div>
  );
}
