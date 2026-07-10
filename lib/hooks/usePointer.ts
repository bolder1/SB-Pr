"use client";

import { useEffect } from "react";
import { useAmbientStore } from "@/lib/store";

// Writes normalized pointer position into the ambient store. The canvas reads
// it via getState() in useFrame and lerps — so this never triggers re-renders.
export function usePointer() {
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const onMove = (e: PointerEvent) => {
      useAmbientStore
        .getState()
        .setPointer(e.clientX / window.innerWidth, 1 - e.clientY / window.innerHeight);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
}
