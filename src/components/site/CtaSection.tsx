import { Mail } from "lucide-react";
import { motion, useMotionTemplate, useMotionValue } from "motion/react";

import { Button } from "@/components/ui/button";
import { emailUrl, whatsappUrl } from "@/lib/site";

import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";

export function CtaSection({
  title = "Ready for a website that works as hard as you do?",
  text = "Tell us about your business. We'll reply with honest advice and a clear quote — no pressure, no jargon.",
}: {
  title?: string;
  text?: string;
}) {
  const x = useMotionValue(50);
  const y = useMotionValue(50);
  const bg = useMotionTemplate`radial-gradient(600px circle at ${x}% ${y}%, color-mix(in oklab, var(--primary) 22%, transparent), transparent 60%)`;

  return (
    <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
      <Reveal>
        <div
          className="relative overflow-hidden rounded-[2rem] border border-border bg-card p-10 text-center md:p-20"
          onPointerMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect();
            x.set(((e.clientX - r.left) / r.width) * 100);
            y.set(((e.clientY - r.top) / r.height) * 100);
          }}
        >
          <motion.div className="absolute inset-0" style={{ background: bg }} aria-hidden="true" />
          <div
            className="bg-grid absolute inset-0 opacity-50 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]"
            aria-hidden="true"
          />
          <div className="relative">
            <h2 className="mx-auto max-w-3xl text-balance text-3xl font-bold leading-tight md:text-5xl">
              {title}
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-pretty text-muted-foreground md:text-lg">
              {text}
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Button asChild variant="hero" size="xl">
                <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon className="size-5" />
                  Chat on WhatsApp
                </a>
              </Button>
              <Button asChild variant="glass" size="xl">
                <a href={emailUrl()}>
                  <Mail className="size-5" aria-hidden="true" />
                  Send us an email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
