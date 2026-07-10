"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";

// Subtle Figma-style comment pin — the concept's one easter egg.
// Keyboard-focusable, no layout shift; hidden on small screens by default.
export function CommentPin({
  n = 1,
  author,
  message,
  className,
}: {
  n?: number;
  author: string;
  message: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span
      className={cn("absolute z-10 hidden md:inline-block", className)}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      <button
        type="button"
        aria-label={`Comment from ${author}`}
        aria-expanded={open}
        onFocus={() => setOpen(true)}
        onBlur={() => setOpen(false)}
        onClick={() => setOpen((o) => !o)}
        className="flex h-8 w-8 items-center justify-center rounded-[50%_50%_50%_4px] bg-figma font-display text-xs font-bold text-white shadow-[0_4px_14px_rgba(13,153,255,0.4)] transition-transform duration-200 ease-signature hover:scale-110"
      >
        {n}
      </button>
      {open && (
        <span
          role="tooltip"
          className="absolute bottom-[calc(100%+10px)] left-0 w-56 rounded-xl rounded-bl-[3px] border border-hairline bg-panel p-3.5 text-left text-[13px] leading-relaxed text-ink-dim shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
        >
          <b className="mb-1 block font-display text-xs font-semibold text-ink">{author}</b>
          {message}
        </span>
      )}
    </span>
  );
}
