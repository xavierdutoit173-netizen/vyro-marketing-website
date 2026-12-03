import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll } from "motion/react";
import { useRef } from "react";

import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { RevealLi } from "@/components/site/Reveal";
import { PROCESS_STEPS } from "@/lib/services";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      { title: "Our Website Process — Vyro Marketing Agency" },
      {
        name: "description",
        content:
          "How Vyro takes your website from first message to launch: discover, plan, design, build, launch and grow.",
      },
      { property: "og:title", content: "Our Process — Vyro Marketing Agency" },
      {
        property: "og:description",
        content:
          "A clear, simple process from first message to a live website that grows your business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ProcessPage,
});

const DETAILS = [
  [
    "A quick chat about your business",
    "Your customers and competitors",
    "What a win looks like for you",
  ],
  ["List of pages and content", "The main action visitors should take", "Agreed scope and quote"],
  ["Look and feel of your site", "Your feedback, built in", "Final design you're happy with"],
  [
    "Fast, mobile-first build",
    "Readable text and clear buttons",
    "Testing on phones and computers",
  ],
  ["Website goes live on your domain", "A walkthrough of your site", "Help when you need changes"],
];

function ProcessPage() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });

  return (
    <>
      <PageHero
        eyebrow="Process"
        title="Simple, clear and built around you."
        intro="No confusing jargon and no guesswork. Here's exactly how we take your website from an idea to a live site that brings in customers."
      />

      <section className="mx-auto max-w-4xl px-5 md:px-8">
        <div className="relative">
          <div
            className="absolute bottom-0 left-6 top-0 w-px bg-border md:left-10"
            aria-hidden="true"
          />
          <motion.div
            className="absolute left-6 top-0 w-px origin-top bg-brand-gradient md:left-10"
            style={{ scaleY: scrollYProgress, height: "100%" }}
            aria-hidden="true"
          />
          <ol ref={ref} className="relative space-y-10 pl-16 md:pl-24">
            {PROCESS_STEPS.map((s, i) => (
              <RevealLi key={s.title} className="relative">
                <span className="absolute -left-16 top-0 flex h-12 w-12 items-center justify-center rounded-full border border-primary/50 bg-background font-display font-bold text-primary md:-left-[5.25rem] md:h-14 md:w-14 md:text-lg">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="rounded-3xl border border-border bg-card p-7 transition-colors hover:border-primary/50 md:p-9">
                  <h2 className="text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted-foreground">{s.text}</p>
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {(DETAILS[i] ?? []).map((d) => (
                      <li
                        key={d}
                        className="rounded-full bg-elevated px-4 py-1.5 text-sm text-foreground"
                      >
                        {d}
                      </li>
                    ))}
                  </ul>
                </div>
              </RevealLi>
            ))}
          </ol>
        </div>
      </section>

      <CtaSection
        title="Let's start with step one."
        text="Send us a message and tell us about your business. That's all it takes to get going."
      />
    </>
  );
}
