import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { DesignersEye } from "@/components/play/DesignersEye";

export const metadata: Metadata = {
  title: "Play — The Designer's Eye",
  description:
    "A color-perception mini game. One tile is a few shades off — find it before the clock runs out.",
};

export default function PlayPage() {
  return (
    <div className="pb-24 pt-28 text-center md:pt-36">
      <Container>
        <Eyebrow className="justify-center">Mini Game</Eyebrow>
        <h1 className="font-display text-[clamp(34px,5vw,58px)] font-semibold leading-[1.05] tracking-[-0.02em]">
          The{" "}
          <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
            Designer&apos;s Eye
          </em>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[16.5px] text-ink-dim">
          One tile is a few shades off from the rest. Find it. Each round the
          grid grows, the difference shrinks, and the timer tightens. This is
          what design reviews feel like.
        </p>

        <div className="mt-12">
          <DesignersEye />
        </div>

        <div className="mt-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-hairline px-7 py-3.5 font-display text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
          >
            ← Back to work
          </Link>
        </div>
      </Container>
    </div>
  );
}
