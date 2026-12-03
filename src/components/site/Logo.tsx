import { motion } from "motion/react";
import { useId } from "react";

import { cn } from "@/lib/utils";

/** The Vyro "V" mark, redrawn as SVG so it stays sharp and can animate. */
export function VMark({ className, animate = false }: { className?: string; animate?: boolean }) {
  const id = useId().replace(/:/g, "");
  const draw = animate
    ? { initial: { pathLength: 0, opacity: 0 }, animate: { pathLength: 1, opacity: 1 } }
    : {};
  return (
    <svg viewBox="0 0 100 100" className={cn("h-8 w-8", className)} aria-hidden="true">
      <defs>
        <linearGradient id={`vg-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--primary)" />
          <stop offset="100%" stopColor="var(--brand-cyan)" />
        </linearGradient>
      </defs>
      <motion.path
        d="M18 22 L48 74"
        stroke="var(--foreground)"
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
        {...draw}
        transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
      />
      <motion.path
        d="M82 18 L48 76"
        stroke={`url(#vg-${id})`}
        strokeWidth="15"
        strokeLinecap="round"
        fill="none"
        {...draw}
        transition={{ duration: 0.9, delay: 0.35, ease: [0.65, 0, 0.35, 1] }}
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <VMark className="h-8 w-8" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-lg font-bold tracking-[0.2em] text-foreground">
          VYRO
        </span>
        <span className="mt-1 text-[0.6rem] font-semibold tracking-[0.42em] text-primary">
          MARKETING
        </span>
      </span>
    </span>
  );
}
