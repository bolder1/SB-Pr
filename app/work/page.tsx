import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { WorkCard } from "@/components/home/WorkCard";
import { work } from "@/lib/work";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Selected product design and marketing work across enterprise SaaS and security — SecureShare, 2FA policy enforcement, and an editorial security newsletter.",
};

export default function WorkPage() {
  return (
    <div className="pb-24 pt-28 md:pt-36">
      <Container>
        <Reveal>
          <Eyebrow>Selected Work</Eyebrow>
        </Reveal>
        <Reveal delayIndex={1}>
          <h1 className="max-w-3xl font-display text-[clamp(38px,5.5vw,72px)] font-semibold leading-[1.02] tracking-[-0.025em]">
            Case studies in{" "}
            <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
              secure SaaS
            </em>{" "}
            design.
          </h1>
        </Reveal>
        <Reveal delayIndex={2}>
          <p className="mt-5 max-w-xl text-ink-dim">
            Enterprise products where every screen has to earn trust before it
            earns clicks — designed end-to-end, from product UI to the campaign
            that launches it.
          </p>
        </Reveal>

        <div className="mt-14 border-t border-hairline">
          {work.map((study, i) => (
            <Reveal key={study.slug} delayIndex={i}>
              <WorkCard study={study} />
            </Reveal>
          ))}
        </div>
      </Container>
    </div>
  );
}
