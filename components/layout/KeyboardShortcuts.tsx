"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";

// Figma-style single-key navigation: V home · F work · A about · P play · C contact.
const map: Record<string, string> = {
  v: "/",
  f: "/#work",
  a: "/about",
  p: "/play",
  c: "/#contact",
};

export function KeyboardShortcuts() {
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const el = document.activeElement as HTMLElement | null;
      if (el && (/input|textarea|select/i.test(el.tagName) || el.isContentEditable)) return;
      const to = map[e.key.toLowerCase()];
      if (!to) return;
      const [path, hash] = to.split("#");
      if (hash && pathname === (path || "/")) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(hash)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      } else {
        router.push(to);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [router, pathname]);

  return null;
}
