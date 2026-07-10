import { Container } from "@/components/ui/Container";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

const skills = [
  "Design Systems",
  "Motion Design",
  "Illustration",
  "Brand",
  "Storytelling",
  "Marketing Craft",
  "Prototyping",
];

export function BeyondInterfaces() {
  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>Beyond Interfaces</Eyebrow>
        </Reveal>
        <Reveal delayIndex={1}>
          <p className="mt-4 font-display text-[clamp(28px,4.6vw,52px)] font-semibold leading-[1.35] tracking-[-0.01em]">
            {skills.map((s, i) => (
              <span key={s}>
                <span className="text-ink-faint transition-colors duration-300 hover:text-accent">
                  {s}
                </span>
                {i < skills.length - 1 && (
                  <em className="px-2 align-middle font-serif text-[0.6em] italic text-ink">
                    &amp;
                  </em>
                )}
              </span>
            ))}
            <em className="px-2 align-middle font-serif text-[0.6em] italic text-accent">
              many more…
            </em>
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
