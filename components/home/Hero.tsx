import { Marquee } from "@/components/motion/Marquee";
import { Reveal } from "@/components/motion/Reveal";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";

const bigType =
  "px-[0.18em] font-display text-[clamp(56px,11.5vw,150px)] font-bold uppercase leading-none tracking-[-0.03em]";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 md:pt-36">
      <h1 className="sr-only">
        {site.name} — {site.role}
      </h1>

      <div aria-hidden className="select-none">
        <Marquee durationSec={36}>
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={bigType}>
              {site.name}
            </span>
          ))}
        </Marquee>
        <Marquee durationSec={36} reverse className="-mt-[0.14em]">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className={`ink-stroke ${bigType}`}>
              Designer
            </span>
          ))}
        </Marquee>
      </div>

      <Container className="mt-14">
        <div className="grid items-end gap-10 md:grid-cols-[1.2fr_0.8fr]">
          <Reveal>
            <p className="max-w-xl text-[clamp(19px,2.2vw,26px)] leading-relaxed text-ink">
              {site.role} crafting{" "}
              <em className="font-serif not-italic text-accent [font-style:italic]">
                secure, human-centered
              </em>{" "}
              SaaS experiences — from enterprise product UI to marketing design
              and motion.
            </p>
          </Reveal>
          <Reveal delayIndex={1}>
            <p className="font-display text-[13px] uppercase tracking-[0.14em] text-ink-dim md:text-right">
              Based in
              <b className="mt-1.5 block font-medium text-ink">{site.location}</b>
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
