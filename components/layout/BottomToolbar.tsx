"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { nav, spySections, type NavItem } from "@/lib/nav";
import { navIcons } from "./icons";
import { cn } from "@/lib/utils";
import { useAmbientStore } from "@/lib/store";

// Figma-style zoom pill — reads scroll depth from the ambient store.
function ZoomPill() {
  const scroll = useAmbientStore((s) => s.scroll);
  return (
    <span
      className="hidden w-14 text-center font-display text-[11.5px] tabular-nums text-ink-faint lg:block"
      title="Scroll depth"
      aria-hidden
    >
      {Math.round(25 + scroll * 75)}%
    </span>
  );
}

export function BottomToolbar() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [activeSpy, setActiveSpy] = useState<string>("top");

  useEffect(() => {
    if (!onHome) return;
    const els = spySections
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!els.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveSpy(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [onHome]);

  const isActive = (item: NavItem): boolean => {
    if (item.kind === "route") {
      if (item.href === "/") return onHome && activeSpy === "top";
      return pathname === item.href || pathname.startsWith(item.href + "/");
    }
    return onHome && activeSpy === item.sectionId;
  };

  return (
    <nav
      aria-label="Primary"
      className="fixed bottom-4 left-1/2 z-[100] -translate-x-1/2 pb-[env(safe-area-inset-bottom)]"
    >
      <ul className="flex items-center gap-1 rounded-2xl border border-white/10 bg-panel/80 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.55),0_2px_8px_rgba(0,0,0,0.4)] backdrop-blur-xl">
        {nav.map((item) => {
          const active = isActive(item);
          return (
            <li key={item.id}>
              <Link
                href={item.href}
                aria-label={item.label}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "group/nav relative flex items-center gap-2 rounded-xl px-3 py-2.5 font-display text-[13px] font-medium transition duration-200 ease-signature",
                  active
                    ? "bg-accent text-bg"
                    : "text-ink-dim hover:bg-white/[0.06] hover:text-ink",
                )}
              >
                {navIcons[item.id]}
                <span className="hidden sm:inline">{item.label}</span>
                {/* Figma-style tooltip with keyboard hint */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-[calc(100%+12px)] left-1/2 hidden -translate-x-1/2 translate-y-1 whitespace-nowrap rounded-md bg-black px-2.5 py-1.5 font-display text-[11px] font-medium text-ink opacity-0 transition-all duration-200 ease-signature group-hover/nav:translate-y-0 group-hover/nav:opacity-100 md:block"
                >
                  {item.label}
                  <b className="ml-1.5 font-semibold text-ink-faint">{item.hint}</b>
                </span>
              </Link>
            </li>
          );
        })}
        <li aria-hidden className="mx-1 hidden h-6 w-px bg-white/10 lg:block" />
        <li>
          <ZoomPill />
        </li>
      </ul>
    </nav>
  );
}
