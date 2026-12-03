import { createFileRoute } from "@tanstack/react-router";
import { Compass, HeartHandshake, Lightbulb, Target } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import logo from "@/assets/vyro-logo.webp.asset.json";
import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { Reveal } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Vyro Marketing Agency — Websites with purpose" },
      {
        name: "description",
        content:
          "Vyro Marketing Agency helps businesses grow by building them premium new websites. Learn what we stand for.",
      },
      { property: "og:title", content: "About Vyro Marketing Agency" },
      {
        property: "og:description",
        content:
          "We help businesses grow by building them premium new websites — honestly and properly.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: AboutPage,
});

const VALUES = [
  {
    icon: Target,
    title: "Results first",
    text: "A beautiful website is only worth it if it brings you customers. Every decision we make serves that goal.",
  },
  {
    icon: HeartHandshake,
    title: "Straight talk",
    text: "Clear advice, honest quotes and no made-up reviews or numbers. You'll always know where you stand.",
  },
  {
    icon: Lightbulb,
    title: "Premium craft",
    text: "Thoughtful design, smooth motion and fine detail that make your business look as good as it is.",
  },
  {
    icon: Compass,
    title: "Built to last",
    text: "Fast, accessible and privacy-respecting websites that keep working for your business long after launch.",
  },
];

function AboutPage() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const scale = useTransform(scrollYProgress, [0, 0.5], [0.85, 1]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-4, 4]);

  return (
    <>
      <PageHero
        eyebrow="About us"
        title="We help businesses grow, one website at a time."
        intro="Vyro Marketing Agency exists for one reason: to give growing businesses a website that looks world-class and actually brings in customers."
      />

      <section className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-12 md:px-8 lg:grid-cols-2">
        <div ref={ref}>
          <motion.div style={{ scale, rotate }} className="relative mx-auto max-w-md">
            <div
              className="absolute -inset-6 rounded-[2.5rem] bg-brand-gradient opacity-25 blur-3xl"
              aria-hidden="true"
            />
            <img
              src={logo.url}
              alt="Vyro logo: a white and mint-green V above the word VYRO"
              width={640}
              height={640}
              loading="lazy"
              className="relative w-full rounded-[2rem] border border-border shadow-card"
            />
          </motion.div>
        </div>
        <div>
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              Our story
            </p>
            <h2 className="mt-4 text-balance text-4xl font-bold leading-tight md:text-5xl">
              Great businesses deserve great websites.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 space-y-5 text-lg leading-relaxed text-muted-foreground">
              <p>
                Too many good businesses lose customers to an outdated, slow or confusing website.
                We started Vyro to change that.
              </p>
              <p>
                We combine premium design with solid, modern building so your website makes a strong
                first impression, works perfectly on every phone and makes it effortless for
                customers to get in touch.
              </p>
              <p>
                We keep things personal and simple: you talk directly to the people building your
                website, on WhatsApp or email, from first idea to launch.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            What we stand for
          </p>
          <h2 className="mt-4 text-4xl font-bold md:text-5xl">Our values</h2>
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {VALUES.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.08}>
              <SpotlightCard>
                <v.icon className="size-8 text-primary" aria-hidden="true" />
                <h3 className="mt-6 text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{v.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </section>

      <CtaSection />
    </>
  );
}
