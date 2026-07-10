"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { revealVariants } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function Reveal({
  children,
  delayIndex = 0,
  className,
}: {
  children: ReactNode;
  delayIndex?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={cn(className)}
      variants={revealVariants}
      custom={delayIndex}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.2 }}
    >
      {children}
    </motion.div>
  );
}
