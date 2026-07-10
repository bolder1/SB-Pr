"use client";

import dynamic from "next/dynamic";
import { useEffect } from "react";
import { useWebGLSupport } from "@/lib/hooks/useWebGLSupport";
import { usePrefersReducedMotion } from "@/lib/hooks/usePrefersReducedMotion";
import { usePointer } from "@/lib/hooks/usePointer";
import { useAmbientStore } from "@/lib/store";

// Canvas is code-split and never server-rendered — it downloads only when the
// capability gate clears, so low-end / no-WebGL visitors never pay for it.
const AmbientCanvas = dynamic(() => import("./AmbientCanvas"), { ssr: false });

export function AmbientBackground() {
  const webgl = useWebGLSupport();
  const reduce = usePrefersReducedMotion();
  usePointer();

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      useAmbientStore.getState().setScroll(max > 0 ? el.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const useCanvas = webgl === true;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {/* CSS gradient fallback — always painted; the canvas (opaque) covers it when active */}
      <div
        className="absolute inset-0 bg-bg"
        style={{
          backgroundImage:
            "radial-gradient(120% 90% at 50% -10%, rgba(255,122,61,0.07), transparent 55%)," +
            "radial-gradient(90% 70% at 82% 108%, rgba(13,153,255,0.05), transparent 60%)",
        }}
      />
      {useCanvas && <AmbientCanvas reducedMotion={reduce} />}
      {/* dot grid overlays the gradient/canvas */}
      <div className="dot-grid absolute inset-0" />
      {/* legibility vignette top & bottom */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(12,12,14,0.28), transparent 18%, transparent 82%, rgba(12,12,14,0.5))",
        }}
      />
    </div>
  );
}
