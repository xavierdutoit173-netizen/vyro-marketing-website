import { motion, useMotionTemplate, useMotionValue } from "motion/react";
import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

/** Card with a soft brand-coloured glow that follows the pointer. */
export function SpotlightCard({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);
  const bg = useMotionTemplate`radial-gradient(360px circle at ${x}px ${y}px, color-mix(in oklab, var(--primary) 16%, transparent), transparent 70%)`;
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 24 }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onPointerLeave={() => {
        x.set(-200);
        y.set(-200);
      }}
      className={cn(
        "group relative h-full overflow-hidden rounded-3xl border border-border bg-card p-7 transition-colors hover:border-primary/50 md:p-8",
        className,
      )}
    >
      <motion.div
        className="pointer-events-none absolute inset-0"
        style={{ background: bg }}
        aria-hidden="true"
      />
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
