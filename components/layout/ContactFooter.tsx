import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { CommentPin } from "@/components/layout/CommentPin";
import { site } from "@/lib/site";

export function ContactFooter() {
  return (
    <footer id="contact" className="relative z-10 border-t border-hairline pt-24">
      <Container>
        <Reveal>
          <span className="inline-flex items-center gap-3 rounded-full border border-hairline px-6 py-3 font-display text-[13px] uppercase tracking-[0.1em] text-ink-dim">
            <span
              aria-hidden
              className="h-2 w-2 rounded-full bg-green [animation:pulse-soft_2s_infinite]"
            />
            {site.availability}
          </span>
        </Reveal>
        <Reveal delayIndex={1}>
          <p className="mt-8 max-w-3xl font-display text-[clamp(23px,3.2vw,40px)] font-medium leading-[1.28] tracking-[-0.01em]">
            Available for{" "}
            <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
              senior product design
            </em>{" "}
            roles, creative collaborations, and ambitious digital projects.
          </p>
        </Reveal>
        <Reveal delayIndex={2}>
          <a
            href={`mailto:${site.email}`}
            className="mt-8 inline-block border-b border-accent pb-1 font-display text-[clamp(18px,2.3vw,25px)] transition-colors hover:text-accent"
          >
            {site.email}
          </a>
        </Reveal>
        <Reveal delayIndex={3}>
          <div className="mt-6 flex flex-wrap gap-6">
            <a
              href={site.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-dim transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>
            <a
              href={site.socials.resume}
              className="text-sm text-ink-dim transition-colors hover:text-accent"
            >
              Resume ↗
            </a>
            <a
              href={site.socials.dribbble}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-ink-dim transition-colors hover:text-accent"
            >
              Dribbble ↗
            </a>
          </div>
        </Reveal>
      </Container>

      <div className="relative mt-16 select-none">
        <div className="ink-stroke relative text-center font-display text-[clamp(80px,16vw,240px)] font-bold uppercase leading-[0.85] tracking-[-0.04em]">
          {site.name}
          <CommentPin
            n={1}
            author="Product Manager"
            message="ship it."
            className="right-[8%] top-0"
          />
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-hairline px-6 py-6 font-display text-xs tracking-[0.06em] text-ink-faint md:px-10">
        <span>© 2026 {site.name}</span>
        <span>Designed &amp; built with intent · {site.location}</span>
      </div>
    </footer>
  );
}
