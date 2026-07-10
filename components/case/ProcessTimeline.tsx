import type { ProcessStep } from "@/lib/case-content";
import { Reveal } from "@/components/motion/Reveal";

export function ProcessTimeline({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="mt-10 space-y-0">
      {steps.map((s, i) => (
        <li key={s.n} className="relative pb-10 pl-14 last:pb-0 md:pl-16">
          {/* rail */}
          {i < steps.length - 1 && (
            <span
              aria-hidden
              className="absolute left-[15px] top-9 h-[calc(100%-28px)] w-px bg-hairline md:left-[17px]"
            />
          )}
          <span
            aria-hidden
            className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-raised font-display text-[11px] font-semibold text-accent md:h-9 md:w-9"
          >
            {s.n}
          </span>
          <Reveal>
            <h3 className="font-display text-xl font-semibold">{s.title}</h3>
            <p className="mt-2 max-w-2xl text-[15.5px] leading-relaxed text-ink-dim">{s.body}</p>
            <p className="mt-4 max-w-2xl border-l-2 border-accent pl-4 font-serif text-[17px] italic leading-relaxed text-ink">
              {s.insight}
            </p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
