import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-hairline px-4 py-1.5 font-display text-[11px] uppercase tracking-[0.1em] text-ink-dim",
        className,
      )}
    >
      {children}
    </span>
  );
}
