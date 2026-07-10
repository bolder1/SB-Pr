"use client";

import type { CSSProperties, ReactNode } from "react";
import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

// Seamless marquee: one track holds two copies of the content; the track
// translates by -50% (= one copy width). Reduced motion → static, no animation.
export function Marquee({
  children,
  reverse = false,
  durationSec = 32,
  className,
  fade = false,
}: {
  children: ReactNode;
  reverse?: boolean;
  durationSec?: number;
  className?: string;
  fade?: boolean;
}) {
  const reduce = useReducedMotion();
  const anim = reduce ? "" : reverse ? "animate-marquee-reverse" : "animate-marquee";

  return (
    <div
      className={cn(
        "pause-on-hover relative overflow-hidden",
        fade &&
          "[mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]",
        className,
      )}
    >
      <div
        className={cn("flex w-max", anim)}
        style={{ "--marquee-dur": `${durationSec}s` } as CSSProperties}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
