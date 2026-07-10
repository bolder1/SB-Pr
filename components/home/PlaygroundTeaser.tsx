import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { LinkButton } from "@/components/ui/LinkButton";

export function PlaygroundTeaser() {
  return (
    <Section>
      <Container>
        <Reveal>
          <div className="grid items-center gap-10 overflow-hidden rounded-2xl border border-hairline bg-gradient-to-br from-card to-raised p-9 transition-colors duration-300 hover:border-accent md:grid-cols-[1fr_auto] md:p-12">
            <div>
              <h3 className="font-display text-[clamp(24px,3.2vw,36px)] font-semibold tracking-[-0.01em]">
                Think you have a{" "}
                <span className="font-serif italic font-normal text-accent">
                  designer&apos;s eye?
                </span>
              </h3>
              <p className="mt-2.5 max-w-md text-ink-dim">
                One tile in the grid is a few shades off. Every round the
                difference shrinks and the clock gets meaner. Most people crack
                around round 9.
              </p>
            </div>
            <LinkButton href="/play">Play the game →</LinkButton>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
