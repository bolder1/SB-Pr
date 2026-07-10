import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function LinkButton({
  href,
  children,
  variant = "solid",
  external = false,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: "solid" | "ghost";
  external?: boolean;
  className?: string;
}) {
  const base =
    "inline-flex items-center gap-2.5 rounded-full font-display text-sm font-semibold px-7 py-3.5 transition duration-200 ease-signature active:scale-[0.97]";
  const styles =
    variant === "solid"
      ? "bg-accent text-bg hover:bg-ink hover:-translate-y-0.5"
      : "border border-hairline text-ink hover:border-accent hover:text-accent";
  const cls = cn(base, styles, className);

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
