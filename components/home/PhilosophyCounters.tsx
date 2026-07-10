import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { CountUp } from "@/components/motion/CountUp";
import { site } from "@/lib/site";

const chips = [
  "Enterprise SaaS",
  "Atlassian Ecosystem",
  "Security Products",
  "Design Systems",
  "Marketing Design",
  "Motion",
];

export function PhilosophyCounters() {
  return (
    <section className="relative py-24 md:py-28">
      <Container>
        <div className="grid gap-14 md:grid-cols-2">
          <Reveal>
            <Eyebrow>Philosophy</Eyebrow>
            <h2 className="font-display text-[clamp(34px,4.8vw,58px)] font-semibold leading-[1.08] tracking-[-0.02em]">
              From vision
              <br />
              to{" "}
              <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
                experience
              </em>
            </h2>
          </Reveal>
          <Reveal delayIndex={1}>
            <p className="text-[clamp(18px,1.9vw,22px)] leading-relaxed text-ink-dim">
              I help SaaS teams turn{" "}
              <strong className="font-medium text-ink">
                complex, security-heavy products
              </strong>{" "}
              into experiences people actually enjoy using — from product
              strategy to pixel-perfect execution, and the marketing that ships
              alongside it. I design the{" "}
              <strong className="font-medium text-ink">full package</strong>, not
              just the screens.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {chips.map((c) => (
                <span
                  key={c}
                  className="rounded-full border border-hairline px-5 py-2.5 font-display text-sm font-medium text-ink-dim transition-colors duration-300 hover:border-accent hover:text-ink"
                >
                  {c}
                </span>
              ))}
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-3">
          {site.counters.map((c, i) => (
            <Reveal key={i} delayIndex={i} className="bg-raised p-8">
              <div className="font-display text-[clamp(36px,4.2vw,52px)] font-bold tracking-[-0.02em]">
                {"display" in c ? (
                  <span>{c.display}</span>
                ) : (
                  <span>
                    <CountUp to={c.value} suffix={c.suffix} />
                  </span>
                )}
              </div>
              <div className="mt-1 text-sm text-ink-dim">{c.label}</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
