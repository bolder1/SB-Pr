import { Container } from "@/components/ui/Container";
import { Eyebrow, Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

const steps = [
  {
    letter: "a",
    title: "Research",
    body: "Understanding users, business goals, and the marketplace before a single pixel moves.",
  },
  {
    letter: "b",
    title: "Strategy",
    body: "Turning insight into creative direction — concepts, metaphors, and visual systems worth betting on.",
  },
  {
    letter: "c",
    title: "Design",
    body: "Executing with precision — layouts, components, and details that hold up under enterprise scrutiny.",
  },
  {
    letter: "d",
    title: "Launch",
    body: "Refining, testing, and shipping — plus the emailers, thumbnails, and campaigns that carry it to market.",
  },
];

export function Process() {
  return (
    <Section>
      <Container>
        <Reveal>
          <Eyebrow>Process</Eyebrow>
        </Reveal>
        <Reveal delayIndex={1}>
          <h2 className="font-display text-[clamp(34px,4.8vw,58px)] font-semibold leading-[1.08] tracking-[-0.02em]">
            How I{" "}
            <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
              work
            </em>
          </h2>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
          {steps.map((s, i) => (
            <Reveal
              key={s.letter}
              delayIndex={i % 2}
              className="group relative overflow-hidden bg-bg p-9 transition-colors duration-300 hover:bg-raised"
            >
              <div className="mb-5 font-serif text-6xl italic leading-none text-ink-faint transition-colors duration-300 group-hover:text-accent">
                {s.letter}
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold">{s.title}</h3>
              <p className="max-w-sm text-[15px] text-ink-dim">{s.body}</p>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-500 ease-signature group-hover:scale-x-100"
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}
