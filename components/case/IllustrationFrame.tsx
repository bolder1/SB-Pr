import type { IllustrationVariant } from "@/lib/case-content";
import { cn } from "@/lib/utils";

// ============================================================
// Polished abstract placeholders — swapped for real product
// imagery later. Built from skeleton primitives + brand
// gradients so they read as designed, not as missing.
// ============================================================

const bands: Record<"orange" | "blue" | "teal", string> = {
  orange:
    "radial-gradient(120% 140% at 20% 15%, #FFB27A 0%, #FF7A3D 38%, #B33A12 76%, #2A0E04 100%)",
  blue: "radial-gradient(120% 140% at 80% 15%, #9DB4FF 0%, #4C63E0 42%, #1B2570 78%, #070B2E 100%)",
  teal: "radial-gradient(130% 120% at 25% 85%, #C8F0E4 0%, #3FA98F 40%, #14544A 76%, #04201C 100%)",
};

function Line({ w, className }: { w: string; className?: string }) {
  return <span className={cn("block h-2 rounded-full bg-white/12", w, className)} />;
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 stroke-accent" fill="none" strokeWidth={2} aria-hidden>
      <rect x="5" y="11" width="14" height="9" rx="2" />
      <path d="M8 11V7a4 4 0 018 0v4" />
    </svg>
  );
}

function ShareModal() {
  return (
    <div className="relative mx-auto my-12 w-[min(430px,84%)] rounded-xl border border-white/10 bg-panel/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
        <Line w="w-24" className="bg-white/20" />
        <span className="flex items-center gap-1.5 rounded-full bg-accent/15 px-2.5 py-1 font-display text-[10px] font-semibold uppercase tracking-[0.08em] text-accent">
          <LockIcon /> Protected
        </span>
      </div>
      <div className="space-y-4 px-5 py-5">
        <div className="flex items-center gap-2.5 rounded-lg border border-hairline bg-bg/60 px-3 py-2.5">
          <LockIcon />
          <Line w="flex-1" />
          <span className="h-6 w-12 rounded-md bg-figma/90" />
        </div>
        {[0, 1].map((i) => (
          <div key={i} className="flex items-center justify-between">
            <Line w={i === 0 ? "w-32" : "w-24"} />
            <span className="relative h-[18px] w-8 rounded-full bg-accent/80">
              <span className="absolute right-0.5 top-0.5 h-[14px] w-[14px] rounded-full bg-bg" />
            </span>
          </div>
        ))}
        <div className="flex items-center justify-between">
          <Line w="w-36" />
          <span className="rounded border border-hairline px-1.5 py-0.5 font-display text-[10px] text-ink-dim">
            7 days
          </span>
        </div>
      </div>
      <div className="flex justify-end gap-2 border-t border-hairline px-5 py-4">
        <span className="h-8 w-16 rounded-full border border-hairline" />
        <span className="h-8 w-24 rounded-full bg-accent" />
      </div>
    </div>
  );
}

function PolicyPanel() {
  return (
    <div className="relative mx-auto my-12 w-[min(480px,88%)] rounded-xl border border-white/10 bg-panel/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <div className="flex items-center justify-between border-b border-hairline px-5 py-3.5">
        <Line w="w-32" className="bg-white/20" />
        <span className="h-7 w-20 rounded-full bg-accent/90" />
      </div>
      <div className="px-5 py-2">
        {[
          { status: "Enforced", dot: "bg-green" },
          { status: "Enforced", dot: "bg-green" },
          { status: "Exempt", dot: "bg-accent" },
          { status: "Enforced", dot: "bg-green" },
        ].map((row, i) => (
          <div
            key={i}
            className={cn(
              "flex items-center gap-3 py-3",
              i < 3 && "border-b border-hairline",
            )}
          >
            <span className="h-6 w-6 rounded-full bg-white/10" />
            <Line w={i % 2 ? "w-28" : "w-24"} />
            <span className="ml-auto flex items-center gap-1.5">
              <span className={cn("h-1.5 w-1.5 rounded-full", row.dot)} />
              <span className="font-display text-[10px] uppercase tracking-[0.1em] text-ink-dim">
                {row.status}
              </span>
            </span>
            <span className="h-5 w-16 rounded border border-hairline" />
          </div>
        ))}
      </div>
    </div>
  );
}

function Emailer() {
  return (
    <div className="relative mx-auto my-12 w-[min(400px,82%)] rounded-xl border border-white/10 bg-panel/95 shadow-[0_24px_60px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-2.5 border-b border-hairline px-5 py-3.5">
        <span className="h-5 w-5 rounded-full bg-accent" />
        <Line w="w-20" className="bg-white/20" />
      </div>
      <div className="space-y-4 px-5 py-5">
        <div
          className="flex h-24 items-center justify-center rounded-lg"
          style={{ background: bands.orange }}
        >
          <LockIcon />
        </div>
        <Line w="w-4/5" className="h-3 bg-white/20" />
        <Line w="w-3/5" className="h-3 bg-white/20" />
        <div className="space-y-2 pt-1">
          <Line w="w-full" />
          <Line w="w-11/12" />
          <Line w="w-2/3" />
        </div>
        <div className="flex gap-2 pt-2">
          <span className="flex h-9 items-center rounded-full bg-accent px-4 font-display text-[11px] font-semibold text-bg">
            View listing
          </span>
          <span className="h-9 w-24 rounded-full border border-hairline" />
        </div>
      </div>
    </div>
  );
}

const variants: Record<IllustrationVariant, () => React.JSX.Element> = {
  "share-modal": ShareModal,
  "policy-panel": PolicyPanel,
  emailer: Emailer,
};

export function IllustrationFrame({
  variant,
  caption,
  band,
  className,
}: {
  variant: IllustrationVariant;
  caption: string;
  band: "orange" | "blue" | "teal";
  className?: string;
}) {
  const Inner = variants[variant];
  return (
    <figure className={className}>
      <div
        className="grain-overlay relative overflow-hidden rounded-2xl border border-hairline"
        style={{ background: bands[band] }}
      >
        <Inner />
      </div>
      <figcaption className="mt-3 text-[12px] text-ink-faint">{caption}</figcaption>
    </figure>
  );
}
