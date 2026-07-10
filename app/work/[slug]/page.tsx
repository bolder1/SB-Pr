import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";
import { work, type BandToken } from "@/lib/work";
import { caseContents, type CaseContent } from "@/lib/case-content";
import { CaseHeading, Rich } from "@/components/case/Rich";
import { TldrBox } from "@/components/case/TldrBox";
import { IllustrationFrame } from "@/components/case/IllustrationFrame";
import { ProcessTimeline } from "@/components/case/ProcessTimeline";
import { DecisionList } from "@/components/case/DecisionList";
import { BeforeAfter } from "@/components/case/BeforeAfter";
import { OutcomeMetrics } from "@/components/case/OutcomeMetrics";
import { ImpactGlobe } from "@/components/case/globe/ImpactGlobe";

export function generateStaticParams() {
  return work.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = work.find((w) => w.slug === slug);
  if (!study) return {};
  return { title: study.title, description: study.sub };
}

const bandColor: Record<BandToken, string> = {
  accent: "var(--color-accent)",
  "accent-strong": "var(--color-accent-strong)",
  figma: "var(--color-figma)",
  green: "var(--color-green)",
  ink: "var(--color-ink-faint)",
};

function SectionShell({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <section className={wide ? "mt-24" : "mx-auto mt-24 max-w-3xl"}>{children}</section>
  );
}

function RichCase({ content }: { content: CaseContent }) {
  return (
    <>
      {/* ===== Problem-first hero ===== */}
      <Reveal>
        <Eyebrow>{content.eyebrow}</Eyebrow>
      </Reveal>
      <Reveal delayIndex={1}>
        <h1 className="max-w-4xl font-display text-[clamp(32px,4.8vw,62px)] font-semibold leading-[1.05] tracking-[-0.025em]">
          {content.problemStatement}
        </h1>
      </Reveal>
      <Reveal delayIndex={2}>
        <p className="mt-6 max-w-2xl text-[clamp(16px,1.7vw,19px)] leading-relaxed text-ink-dim">
          {content.brief}
        </p>
      </Reveal>

      {/* ===== TL;DR — the recruiter's five-second read ===== */}
      <div className="mt-12">
        <Reveal>
          <TldrBox tldr={content.tldr} />
        </Reveal>
      </div>

      {/* ===== Hero visual ===== */}
      <Reveal className="mt-10">
        <IllustrationFrame
          variant={content.heroIllustration.variant}
          caption={content.heroIllustration.caption}
          band={content.heroIllustration.band}
        />
      </Reveal>

      {/* ===== Context ===== */}
      <SectionShell>
        <Reveal>
          <CaseHeading heading={content.context.heading} />
        </Reveal>
        <div className="mt-6 space-y-5 text-[16.5px] leading-relaxed text-ink-dim">
          {content.context.paragraphs.map((p, i) => (
            <Reveal key={i} delayIndex={i}>
              <p>
                <Rich text={p} />
              </p>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <blockquote className="mt-10 border-l-2 border-accent pl-7 font-serif text-[clamp(19px,2.2vw,25px)] italic leading-relaxed">
            {content.context.pullquote}
          </blockquote>
        </Reveal>
      </SectionShell>

      {/* ===== Research process ===== */}
      <SectionShell>
        <Reveal>
          <CaseHeading heading={content.process.heading} />
          <p className="mt-4 max-w-2xl text-[16px] text-ink-dim">{content.process.intro}</p>
        </Reveal>
        <ProcessTimeline steps={content.process.steps} />
      </SectionShell>

      {/* ===== Key decisions ===== */}
      <SectionShell wide>
        <Reveal>
          <CaseHeading heading={content.decisions.heading} />
          <p className="mt-4 max-w-2xl text-[16px] text-ink-dim">{content.decisions.intro}</p>
        </Reveal>
        <DecisionList items={content.decisions.items} />
        <div className="mt-8 grid gap-8 md:grid-cols-2">
          {content.gallery.map((g, i) => (
            <Reveal key={i} delayIndex={i}>
              <IllustrationFrame variant={g.variant} caption={g.caption} band={g.band} />
            </Reveal>
          ))}
        </div>
      </SectionShell>

      {/* ===== Before / after ===== */}
      <SectionShell wide>
        <Reveal>
          <CaseHeading heading={content.beforeAfter.heading} />
          <p className="mt-4 max-w-2xl text-[16px] text-ink-dim">{content.beforeAfter.intro}</p>
        </Reveal>
        <BeforeAfter rows={content.beforeAfter.rows} />
      </SectionShell>

      {/* ===== Outcomes & metrics ===== */}
      <SectionShell wide>
        <Reveal>
          <CaseHeading heading={content.outcomes.heading} />
          <p className="mt-4 max-w-2xl text-[16px] text-ink-dim">{content.outcomes.intro}</p>
        </Reveal>
        <OutcomeMetrics metrics={content.outcomes.metrics} />
      </SectionShell>

      {/* ===== Global impact ===== */}
      <SectionShell wide>
        <Reveal>
          <CaseHeading heading={content.globe.heading} />
          <p className="mt-4 max-w-2xl text-[16px] text-ink-dim">{content.globe.intro}</p>
        </Reveal>
        <ImpactGlobe globe={content.globe} />
      </SectionShell>

      {/* ===== Reflection ===== */}
      <SectionShell>
        <Reveal>
          <CaseHeading heading={content.reflection.heading} />
        </Reveal>
        <div className="mt-6 space-y-5 text-[16.5px] leading-relaxed text-ink-dim">
          {content.reflection.paragraphs.map((p, i) => (
            <Reveal key={i} delayIndex={i}>
              <p>
                <Rich text={p} />
              </p>
            </Reveal>
          ))}
        </div>
        <p className="mt-10 text-[13px] text-ink-faint">{content.confidentialityNote}</p>
      </SectionShell>
    </>
  );
}

function SummaryCase({ slug }: { slug: string }) {
  const study = work.find((w) => w.slug === slug)!;
  return (
    <>
      <Reveal>
        <h1 className="max-w-4xl font-display text-[clamp(34px,5.2vw,68px)] font-semibold leading-[1.03] tracking-[-0.025em]">
          {study.title}
        </h1>
      </Reveal>
      <Reveal delayIndex={1}>
        <p className="mt-5 max-w-2xl text-[clamp(16px,1.7vw,19px)] text-ink-dim">{study.sub}</p>
      </Reveal>

      <Reveal delayIndex={2}>
        <dl className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline md:grid-cols-4">
          {(
            [
              ["Role", study.role],
              ["Scope", study.scope],
              ["Platform", study.platform],
              ["Year", study.year],
            ] as const
          ).map(([k, v]) => (
            <div key={k} className="bg-raised p-5">
              <dt className="mb-1.5 font-display text-[11px] uppercase tracking-[0.16em] text-ink-faint">
                {k}
              </dt>
              <dd className="text-[15px]">{v}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <div
        className="grain-overlay relative mt-8 flex h-[clamp(200px,30vw,380px)] items-center justify-center overflow-hidden rounded-2xl border border-hairline"
        style={{
          backgroundImage: `radial-gradient(120% 140% at 22% 18%, ${bandColor[study.band.from]}, ${bandColor[study.band.to]} 82%)`,
        }}
      >
        <span className="px-6 text-center font-display text-[clamp(28px,6vw,80px)] font-bold uppercase tracking-[-0.03em] text-white/90 mix-blend-overlay">
          {study.title}
        </span>
      </div>

      <div className="mx-auto mt-14 max-w-2xl">
        <p className="text-[16.5px] leading-relaxed text-ink-dim">{study.outcome}</p>
        <div className="mt-12 rounded-2xl border border-dashed border-hairline p-8 text-center">
          <p className="font-display text-sm uppercase tracking-[0.14em] text-ink-faint">
            Full write-up in progress
          </p>
          <p className="mx-auto mt-3 max-w-md text-[15px] text-ink-dim">
            The complete case study — context, problem, key decisions, and process — is being
            written up next. Reach out if you&apos;d like a walkthrough in the meantime.
          </p>
        </div>
        {study.confidential && (
          <p className="mt-6 text-[13px] text-ink-faint">
            Some visuals and figures are abstracted to respect client confidentiality.
          </p>
        )}
      </div>
    </>
  );
}

export default async function CasePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = work.find((w) => w.slug === slug);
  if (!study) notFound();

  const content = caseContents[slug];
  const next = work[(work.findIndex((w) => w.slug === slug) + 1) % work.length];

  return (
    <article className="pb-24 pt-28 md:pt-32">
      <Container>
        <Link
          href="/work"
          className="mb-8 inline-flex items-center gap-2 font-display text-[13px] uppercase tracking-[0.1em] text-ink-dim transition-colors hover:text-accent"
        >
          ← All work
        </Link>

        {content ? <RichCase content={content} /> : <SummaryCase slug={slug} />}
      </Container>

      <div className="mt-24 border-t border-hairline pt-14 text-center">
        <p className="font-display text-xs uppercase tracking-[0.2em] text-ink-faint">
          Next Project
        </p>
        <Link
          href={`/work/${next.slug}`}
          className="mt-3 inline-block font-display text-[clamp(24px,4vw,44px)] font-semibold tracking-[-0.02em] transition-colors hover:text-accent"
        >
          {next.title} →
        </Link>
      </div>
    </article>
  );
}
