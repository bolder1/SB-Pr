import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { featuredWork } from "@/lib/work";
import { WorkCard } from "./WorkCard";

export function SelectedWork() {
  return (
    <Section id="work">
      <Container>
        <Reveal>
          <Eyebrow>Selected Work</Eyebrow>
        </Reveal>
        <Reveal delayIndex={1}>
          <h2 className="font-display text-[clamp(34px,4.8vw,58px)] font-semibold leading-[1.08] tracking-[-0.02em]">
            Craft I&apos;m{" "}
            <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
              proud of
            </em>
          </h2>
        </Reveal>

        <div className="mt-12 border-t border-hairline">
          {featuredWork.map((study, i) => (
            <Reveal key={study.slug} delayIndex={i}>
              <WorkCard study={study} />
            </Reveal>
          ))}
        </div>

        <Reveal delayIndex={featuredWork.length}>
          <div className="mt-10">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-ink-dim transition-colors hover:text-accent"
            >
              View all work
              <span className="transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
