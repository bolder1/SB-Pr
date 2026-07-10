import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export function ExperienceList() {
  return (
    <Section>
      <Container>
        <div className="flex items-end justify-between gap-4">
          <Reveal>
            <Eyebrow>Experience</Eyebrow>
          </Reveal>
          <Reveal delayIndex={1}>
            <Link
              href="/about#experience"
              className="group hidden font-display text-sm text-ink-dim transition-colors hover:text-accent sm:inline-flex sm:items-center sm:gap-2"
            >
              Full history
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </Reveal>
        </div>

        <div className="mt-6 border-t border-hairline">
          {site.experience.map((x, i) => (
            <Reveal key={i} delayIndex={i}>
              <div className="grid grid-cols-1 items-center gap-1.5 border-b border-hairline py-7 transition-[padding] duration-300 ease-signature hover:pl-5 md:grid-cols-[1fr_1fr_auto] md:gap-6">
                <div className="font-display text-[clamp(19px,2.4vw,26px)] font-semibold">
                  {x.role}
                </div>
                <div className="text-ink-dim">{x.company}</div>
                <div className="font-display text-sm tracking-[0.06em] text-ink-faint">
                  {x.period}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
