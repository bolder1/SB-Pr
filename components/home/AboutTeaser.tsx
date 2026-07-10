import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";

export function AboutTeaser() {
  return (
    <Section>
      <Container>
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <Reveal>
            <p className="max-w-2xl font-serif text-[clamp(22px,3vw,34px)] italic leading-[1.4] text-ink">
              A full-package designer for products that carry real weight —
              security software where every screen has to earn trust before it
              earns clicks.
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <LinkButton href="/about" variant="ghost">
              About Subham →
            </LinkButton>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
