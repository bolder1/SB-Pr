import { create } from "zustand";

// Lightweight bridge between DOM pointer/scroll and the WebGL shader.
// The canvas reads these via getState() inside useFrame (no React re-render);
// nothing subscribes reactively, so pointer moves never cause renders.

type AmbientState = {
  px: number; // normalized pointer x 0..1
  py: number; // normalized pointer y 0..1 (bottom-up)
  scroll: number; // page scroll progress 0..1
  setPointer: (x: number, y: number) => void;
  setScroll: (s: number) => void;
};

export const useAmbientStore = create<AmbientState>((set) => ({
  px: 0.5,
  py: 0.5,
  scroll: 0,
  setPointer: (x, y) => set({ px: x, py: y }),
  setScroll: (s) => set({ scroll: s }),
}));
