"use client";

import { useMemo, useRef, type MutableRefObject } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Billboard } from "@react-three/drei";
import * as THREE from "three";
import type { Region } from "@/lib/case-content";

export type RotRef = MutableRefObject<{ y: number; dragging: boolean }>;

function latLonToVec3(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (lat * Math.PI) / 180;
  const lambda = (lon * Math.PI) / 180;
  return new THREE.Vector3(
    r * Math.cos(phi) * Math.cos(lambda),
    r * Math.sin(phi),
    -r * Math.cos(phi) * Math.sin(lambda),
  );
}

function Dots() {
  const positions = useMemo(() => {
    const n = 1600;
    const arr = new Float32Array(n * 3);
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const y = 1 - (i / (n - 1)) * 2;
      const rad = Math.sqrt(Math.max(0, 1 - y * y));
      const th = golden * i;
      arr[i * 3] = Math.cos(th) * rad;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(th) * rad;
    }
    return arr;
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.014}
        color="#f4f2ed"
        transparent
        opacity={0.3}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

function Marker({
  region,
  active,
  reduce,
  onSelect,
  onHover,
}: {
  region: Region;
  active: boolean;
  reduce: boolean;
  onSelect: (id: string) => void;
  onHover: (hovering: boolean) => void;
}) {
  const pos = useMemo(() => latLonToVec3(region.lat, region.lon, 1.02), [region]);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (reduce || !ringRef.current) return;
    const t = clock.getElapsedTime();
    const s = active ? 1 : 1 + 0.18 * Math.sin(t * 2.2 + pos.x * 5);
    ringRef.current.scale.setScalar(s);
  });

  return (
    <group position={pos}>
      {/* generous invisible hit area */}
      <mesh
        onClick={(e) => {
          e.stopPropagation();
          onSelect(region.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
        }}
        onPointerOut={() => onHover(false)}
      >
        <sphereGeometry args={[0.09, 8, 8]} />
        <meshBasicMaterial transparent opacity={0} depthWrite={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[active ? 0.03 : 0.022, 16, 16]} />
        <meshBasicMaterial color={active ? "#ff7a3d" : "#eb5424"} />
      </mesh>
      <Billboard>
        <mesh ref={ringRef}>
          <ringGeometry args={[0.05, 0.062, 32]} />
          <meshBasicMaterial
            color="#ff7a3d"
            transparent
            opacity={active ? 0.9 : 0.4}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      </Billboard>
    </group>
  );
}

function Scene({
  regions,
  activeId,
  reduce,
  rotRef,
  onSelect,
  onHover,
}: {
  regions: Region[];
  activeId: string;
  reduce: boolean;
  rotRef: RotRef;
  onSelect: (id: string) => void;
  onHover: (hovering: boolean) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    if (!reduce && !rotRef.current.dragging) {
      rotRef.current.y += delta * 0.08;
    }
    groupRef.current.rotation.y = rotRef.current.y;
  });

  return (
    <group ref={groupRef} rotation={[0.25, 0, 0]}>
      {/* occlusion sphere hides back-side dots for depth */}
      <mesh>
        <sphereGeometry args={[0.99, 48, 48]} />
        <meshBasicMaterial color="#111114" />
      </mesh>
      <Dots />
      {regions.map((r) => (
        <Marker
          key={r.id}
          region={r}
          active={r.id === activeId}
          reduce={reduce}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
    </group>
  );
}

export default function GlobeCanvas({
  regions,
  activeId,
  reduce,
  rotRef,
  onSelect,
  onHover,
}: {
  regions: Region[];
  activeId: string;
  reduce: boolean;
  rotRef: RotRef;
  onSelect: (id: string) => void;
  onHover: (hovering: boolean) => void;
}) {
  return (
    <Canvas
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      camera={{ position: [0, 0, 2.7], fov: 45 }}
      frameloop="always"
    >
      <Scene
        regions={regions}
        activeId={activeId}
        reduce={reduce}
        rotRef={rotRef}
        onSelect={onSelect}
        onHover={onHover}
      />
    </Canvas>
  );
}
