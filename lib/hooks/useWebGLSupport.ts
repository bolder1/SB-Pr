"use client";

import { useEffect, useState } from "react";

// Returns null until mounted (SSR-safe), then whether the ambient canvas should
// run: real WebGL + a fine pointer + a non-tiny, non-low-memory device.
// Coarse/small/low-end fall back to the CSS gradient.
export function useWebGLSupport(): boolean | null {
  const [supported, setSupported] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") || canvas.getContext("webgl");
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      const small = window.innerWidth < 768;
      const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
      const lowMem = typeof mem === "number" && mem <= 4;
      setSupported(Boolean(gl) && !coarse && !small && !lowMem);
    } catch {
      setSupported(false);
    }
  }, []);

  return supported;
}
