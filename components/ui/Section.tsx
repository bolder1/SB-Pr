import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
  label,
}: {
  id?: string;
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <section id={id} aria-label={label} className={cn("relative py-24 md:py-32", className)}>
      {children}
    </section>
  );
}

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "mb-5 flex items-center gap-3.5 font-display text-[13px] uppercase tracking-[0.18em] text-accent",
        className,
      )}
    >
      {children}
      <span aria-hidden className="h-px w-14 bg-accent/40" />
    </p>
  );
}
