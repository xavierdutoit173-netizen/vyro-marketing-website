import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { ArrowUpRight, Gauge, Smartphone, TrendingUp } from "lucide-react";

const EASE = [0.22, 1, 0.36, 1] as const;

function Block({ className, delay }: { className: string; delay: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scaleX: 0.3 }}
      animate={{ opacity: 1, scaleX: 1 }}
      style={{ originX: 0 }}
      transition={{ duration: 0.8, delay, ease: EASE }}
    />
  );
}

/** An animated browser window that "builds" a website — illustrative only, not a client project. */
export function HeroMockup() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });

  return (
    <div
      className="relative [perspective:1400px]"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set((e.clientX - r.left) / r.width - 0.5);
        my.set((e.clientY - r.top) / r.height - 0.5);
      }}
      onPointerLeave={() => {
        mx.set(0);
        my.set(0);
      }}
      aria-hidden="true"
    >
      <motion.div
        style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }}
        initial={{ opacity: 0, y: 60 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.2, delay: 0.3, ease: EASE }}
        className="relative rounded-2xl border border-border bg-card shadow-card"
      >
        {/* browser chrome */}
        <div className="flex items-center gap-2 border-b border-border px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
          <div className="ml-3 flex-1 rounded-full bg-background/60 px-3 py-1 text-[0.65rem] text-muted-foreground">
            yourbusiness.co.za
          </div>
        </div>
        {/* page */}
        <div className="space-y-4 p-5 md:p-7">
          <div className="flex items-center justify-between">
            <Block className="h-3 w-16 rounded-full bg-foreground/80" delay={0.8} />
            <div className="flex gap-2">
              <Block className="h-2 w-8 rounded-full bg-muted-foreground/40" delay={0.9} />
              <Block className="h-2 w-8 rounded-full bg-muted-foreground/40" delay={0.95} />
              <Block className="h-2 w-10 rounded-full bg-primary" delay={1} />
            </div>
          </div>
          <div className="relative overflow-hidden rounded-xl bg-elevated p-5 md:p-6">
            <motion.div
              className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-brand-gradient opacity-40 blur-2xl"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            />
            <Block className="h-4 w-3/4 rounded-full bg-foreground/90" delay={1.1} />
            <Block className="mt-2.5 h-4 w-1/2 rounded-full bg-foreground/90" delay={1.2} />
            <Block className="mt-4 h-2 w-2/3 rounded-full bg-muted-foreground/50" delay={1.3} />
            <Block className="mt-2 h-2 w-1/2 rounded-full bg-muted-foreground/50" delay={1.35} />
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 1.5, type: "spring" }}
              className="mt-5 inline-flex h-7 items-center rounded-full bg-brand-gradient px-4 text-[0.6rem] font-bold text-primary-foreground"
            >
              Book now
            </motion.div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.6 + i * 0.1, duration: 0.6, ease: EASE }}
                className="rounded-lg border border-border bg-background/50 p-3"
              >
                <div className="h-8 w-8 rounded-md bg-primary/20" />
                <div className="mt-3 h-2 w-full rounded-full bg-muted-foreground/40" />
                <div className="mt-1.5 h-2 w-2/3 rounded-full bg-muted-foreground/30" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* floating chips */}
        <motion.div
          style={{ transform: "translateZ(60px)" }}
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2, duration: 0.7, ease: EASE }}
          className="glass absolute -left-6 top-24 hidden items-center gap-3 rounded-xl border border-border px-4 py-3 shadow-card sm:flex"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/15 text-primary">
            <Gauge className="size-5" />
          </span>
          <span className="text-xs">
            <span className="block font-semibold text-foreground">Built for speed</span>
            <span className="text-muted-foreground">Quick on every device</span>
          </span>
        </motion.div>
        <motion.div
          style={{ transform: "translateZ(80px)" }}
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 2.2, duration: 0.7, ease: EASE }}
          className="glass absolute -right-6 bottom-20 hidden items-center gap-3 rounded-xl border border-border px-4 py-3 shadow-card sm:flex"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-cyan/15 text-brand-cyan">
            <Smartphone className="size-5" />
          </span>
          <span className="text-xs">
            <span className="block font-semibold text-foreground">Mobile-first</span>
            <span className="text-muted-foreground">Looks sharp everywhere</span>
          </span>
        </motion.div>
        <motion.div
          style={{ transform: "translateZ(40px)" }}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.7, ease: EASE }}
          className="glass absolute -top-5 right-10 hidden items-center gap-2 rounded-full border border-border px-4 py-2 text-xs font-semibold shadow-card md:flex"
        >
          <TrendingUp className="size-4 text-primary" />
          Designed to convert
          <ArrowUpRight className="size-3.5 text-muted-foreground" />
        </motion.div>
      </motion.div>
    </div>
  );
}
