"use client";

import dynamic from "next/dynamic";
import { useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import type { CaseContent, Region } from "@/lib/case-content";
import { useWebGLSupport } from "@/lib/hooks/useWebGLSupport";
import { CountUp } from "@/components/motion/CountUp";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

const GlobeCanvas = dynamic(() => import("./GlobeCanvas"), { ssr: false });

function RegionCard({ region, total }: { region: Region; total: number }) {
  const share = Math.round((region.customers / total) * 100);
  return (
    <div className="rounded-2xl border border-hairline bg-card p-7">
      <h3 className="font-display text-xl font-semibold">{region.name}</h3>
      <div className="mt-5 grid grid-cols-2 gap-5">
        <div>
          <b className="block font-display text-[clamp(26px,2.6vw,34px)] font-bold tracking-[-0.02em] text-accent">
            <CountUp to={region.customers} />
          </b>
          <span className="text-[13px] text-ink-dim">customers converted</span>
        </div>
        <div>
          <b className="block font-display text-[clamp(26px,2.6vw,34px)] font-bold tracking-[-0.02em]">
            <CountUp to={region.usersK} suffix="k" />
          </b>
          <span className="text-[13px] text-ink-dim">end users protected</span>
        </div>
      </div>
      <p className="mt-5 text-[14px] leading-relaxed text-ink-dim">{region.note}</p>
      <div className="mt-5">
        <div className="mb-1.5 flex justify-between font-display text-[10px] uppercase tracking-[0.14em] text-ink-faint">
          <span>Share of installs</span>
          <span>{share}%</span>
        </div>
        <span className="block h-1.5 w-full overflow-hidden rounded-full bg-hairline">
          <span
            className="block h-full rounded-full bg-accent transition-[width] duration-500 ease-signature"
            style={{ width: `${share}%` }}
          />
        </span>
      </div>
    </div>
  );
}

export function ImpactGlobe({ globe }: { globe: CaseContent["globe"] }) {
  const { regions } = globe;
  const [activeId, setActiveId] = useState(regions[0].id);
  const [hovering, setHovering] = useState(false);
  const webgl = useWebGLSupport();
  const reduce = useReducedMotion() ?? false;

  const wrapRef = useRef<HTMLDivElement>(null);
  const inView = useInView(wrapRef, { once: true, margin: "260px" });
  const rotRef = useRef({ y: 0, dragging: false });
  const lastX = useRef(0);

  const active = useMemo(
    () => regions.find((r) => r.id === activeId) ?? regions[0],
    [regions, activeId],
  );
  const total = useMemo(() => regions.reduce((s, r) => s + r.customers, 0), [regions]);

  const showCanvas = webgl === true && inView;

  return (
    <div ref={wrapRef}>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        {/* Globe (desktop, WebGL) — CSS-fallback users get the cards grid below */}
        {webgl === true && (
          <div
            className="relative mx-auto aspect-square w-full max-w-[520px] touch-none select-none"
            style={{ cursor: hovering ? "pointer" : rotRef.current.dragging ? "grabbing" : "grab" }}
            onPointerDown={(e) => {
              rotRef.current.dragging = true;
              lastX.current = e.clientX;
              (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
            }}
            onPointerMove={(e) => {
              if (!rotRef.current.dragging) return;
              rotRef.current.y += (e.clientX - lastX.current) * 0.005;
              lastX.current = e.clientX;
            }}
            onPointerUp={() => (rotRef.current.dragging = false)}
            onPointerLeave={() => (rotRef.current.dragging = false)}
            aria-hidden
          >
            {showCanvas && (
              <GlobeCanvas
                regions={regions}
                activeId={activeId}
                reduce={reduce}
                rotRef={rotRef}
                onSelect={setActiveId}
                onHover={setHovering}
              />
            )}
            <span className="pointer-events-none absolute inset-x-0 bottom-2 text-center font-display text-[10px] uppercase tracking-[0.16em] text-ink-faint">
              Drag to rotate · click a marker
            </span>
          </div>
        )}

        {/* Active region card */}
        <div className={cn(webgl !== true && "lg:col-span-2 lg:mx-auto lg:w-full lg:max-w-xl")}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={active.id}
              initial={reduce ? false : { opacity: 0, scale: 0.96, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, scale: 0.98, y: -6 }}
              transition={{ duration: 0.25, ease: EASE }}
            >
              <RegionCard region={active} total={total} />
            </motion.div>
          </AnimatePresence>

          {/* Region chips — the accessible/mobile way to drive the globe */}
          <div className="mt-6 flex flex-wrap gap-2.5" role="tablist" aria-label="Regions">
            {regions.map((r) => (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={r.id === activeId}
                onClick={() => setActiveId(r.id)}
                className={cn(
                  "rounded-full border px-4 py-2 font-display text-[12.5px] font-medium transition-colors duration-200",
                  r.id === activeId
                    ? "border-accent bg-accent/10 text-accent"
                    : "border-hairline text-ink-dim hover:border-ink-faint hover:text-ink",
                )}
              >
                {r.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      <p className="mt-8 text-[12.5px] text-ink-faint">{globe.disclaimer}</p>
    </div>
  );
}
