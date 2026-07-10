import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "A full-package product designer with 7+ years in enterprise SaaS and security — the Atlassian ecosystem, design systems, motion, and the marketing that ships alongside.",
};

const toolbox = [
  { k: "Product Design", v: "Figma, Design Systems" },
  { k: "Motion", v: "After Effects, Premiere" },
  { k: "Illustration", v: "Illustrator, Photoshop" },
  { k: "Print & Brand", v: "CorelDraw, InDesign" },
  { k: "Prototyping", v: "HTML/CSS, Interactive" },
  { k: "Domain", v: "Enterprise SaaS, Security" },
];

const principles = [
  {
    n: "i",
    t: "Trust is the interface",
    b: "In security products, every pixel either builds confidence or erodes it. There is no neutral.",
  },
  {
    n: "ii",
    t: "Ship the whole story",
    b: "A product isn't launched until its marketing looks like it came from the same hands. Because it should.",
  },
  {
    n: "iii",
    t: "Systems beat heroics",
    b: "One great screen is luck. A component language that makes every screen great is craft.",
  },
  {
    n: "iv",
    t: "Edge cases are the plot",
    b: "The happy path is the demo. The empty states, conflicts, and failures are the product.",
  },
];

export default function AboutPage() {
  return (
    <div className="pb-24 pt-28 md:pt-36">
      <Container>
        <Reveal>
          <Eyebrow>About</Eyebrow>
        </Reveal>
        <Reveal delayIndex={1}>
          <h1 className="max-w-4xl font-display text-[clamp(36px,5.2vw,66px)] font-semibold leading-[1.06] tracking-[-0.02em]">
            A{" "}
            <em className="font-serif font-normal not-italic text-accent [font-style:italic]">
              full-package
            </em>{" "}
            designer for products that carry real weight.
          </h1>
        </Reveal>
      </Container>

      <Container className="mt-16">
        <div className="grid gap-16 md:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-[16.5px] leading-relaxed text-ink-dim">
            <p>
              I&apos;ve spent <strong className="font-medium text-ink">7+ years</strong>{" "}
              designing digital products — the last stretch deep inside the
              Atlassian ecosystem, shaping a portfolio of{" "}
              <strong className="font-medium text-ink">
                10–12 enterprise security plugins
              </strong>
              : single sign-on, provisioning, multi-factor authentication, data
              loss prevention, secure sharing, access governance.
            </p>
            <p>
              Security software is a brutal design teacher. Your users are IT
              admins who&apos;ve been burned before; your products fail loudly
              when they fail; and every screen has to earn trust before it earns
              clicks. I&apos;ve learned to design for that reality —{" "}
              <strong className="font-medium text-ink">
                clarity over cleverness, predictability over decoration, and edge
                cases treated as the main plot.
              </strong>
            </p>
            <p>
              What makes my work different is the range. I don&apos;t hand off
              the product UI and walk away — I design the{" "}
              <strong className="font-medium text-ink">
                release emailer, the marketplace listing, the blog thumbnail, the
                event booth graphics, the motion pieces
              </strong>
              . One design brain across the entire journey, from first pixel to
              first customer.
            </p>
            <p>
              Before miniOrange, I spent nearly six years at a startup wearing
              every design hat that existed — which is where the &quot;full
              package&quot; habit was formed. Outside of work: an excellent desi
              home cook (verified by unbiased sources), a traveler, and a sucker
              for a well-told story in any medium.
            </p>
          </div>

          <aside className="self-start rounded-2xl border border-hairline bg-raised p-9">
            <h2 className="mb-5 font-display text-[13px] uppercase tracking-[0.16em] text-accent">
              Toolbox
            </h2>
            <ul>
              {toolbox.map((t, i) => (
                <li
                  key={t.k}
                  className={`flex justify-between gap-4 py-3 text-[15px] ${
                    i < toolbox.length - 1 ? "border-b border-hairline" : ""
                  }`}
                >
                  <b className="font-medium text-ink">{t.k}</b>
                  <span className="text-right text-ink-dim">{t.v}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Container>

      <Container className="mt-24">
        <Eyebrow>Principles</Eyebrow>
        <div className="mt-6 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.n} className="bg-bg p-9">
              <div className="mb-4 font-serif text-4xl italic text-ink-faint">
                {p.n}
              </div>
              <h3 className="mb-2 font-display text-xl font-semibold">{p.t}</h3>
              <p className="max-w-sm text-[15px] text-ink-dim">{p.b}</p>
            </div>
          ))}
        </div>
      </Container>

      <Container id="experience" className="mt-24 scroll-mt-28">
        <Eyebrow>Experience</Eyebrow>
        <div className="mt-6 border-t border-hairline">
          {site.experience.map((x, i) => (
            <div
              key={i}
              className="grid grid-cols-1 items-center gap-1.5 border-b border-hairline py-7 md:grid-cols-[1fr_1fr_auto] md:gap-6"
            >
              <div className="font-display text-[clamp(19px,2.4vw,26px)] font-semibold">
                {x.role}
              </div>
              <div className="text-ink-dim">{x.company}</div>
              <div className="font-display text-sm tracking-[0.06em] text-ink-faint">
                {x.period}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </div>
  );
}
