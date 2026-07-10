"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { useAmbientStore } from "@/lib/store";
import { shaderColors } from "@/lib/tokens";
import { fragmentShader, vertexShader } from "./shaders";

function GradientPlane({ reducedMotion }: { reducedMotion: boolean }) {
  const { size, viewport } = useThree();
  const mouse = useRef(new THREE.Vector2(0.5, 0.5));

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.5, 0.5) },
      uScroll: { value: 0 },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uColorBg: { value: new THREE.Color().fromArray(shaderColors.bg) },
      uColorAccent: { value: new THREE.Color().fromArray(shaderColors.accent) },
      uColorAccent2: { value: new THREE.Color().fromArray(shaderColors.accentStrong) },
      uColorFigma: { value: new THREE.Color().fromArray(shaderColors.figma) },
    }),
    [],
  );

  useEffect(() => {
    uniforms.uResolution.value.set(size.width, size.height);
  }, [size.width, size.height, uniforms]);

  useFrame((_, delta) => {
    const lerp = Math.min(1, delta * 3);
    if (!reducedMotion) uniforms.uTime.value += delta;
    const { px, py, scroll } = useAmbientStore.getState();
    mouse.current.x += (px - mouse.current.x) * lerp;
    mouse.current.y += (py - mouse.current.y) * lerp;
    uniforms.uMouse.value.copy(mouse.current);
    uniforms.uScroll.value += (scroll - uniforms.uScroll.value) * lerp;
  });

  return (
    <mesh scale={[viewport.width, viewport.height, 1]}>
      <planeGeometry args={[1, 1]} />
      <shaderMaterial
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function FrameControl({ reducedMotion }: { reducedMotion: boolean }) {
  const setFrameloop = useThree((s) => s.setFrameloop);
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (reducedMotion) {
      setFrameloop("demand");
      invalidate();
      return;
    }
    setFrameloop("always");
    const onVis = () => setFrameloop(document.hidden ? "never" : "always");
    document.addEventListener("visibilitychange", onVis);
    return () => {
      document.removeEventListener("visibilitychange", onVis);
      setFrameloop("always");
    };
  }, [reducedMotion, setFrameloop, invalidate]);

  return null;
}

export default function AmbientCanvas({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <Canvas
      className="absolute inset-0"
      dpr={[1, 1.5]}
      gl={{ antialias: false, alpha: false, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 5], fov: 50 }}
    >
      <GradientPlane reducedMotion={reducedMotion} />
      <FrameControl reducedMotion={reducedMotion} />
    </Canvas>
  );
}
