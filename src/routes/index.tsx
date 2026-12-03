import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  Eye,
  MessageCircle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Zap,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

import { CtaSection } from "@/components/site/CtaSection";
import { HeroMockup } from "@/components/site/HeroMockup";
import { WhatsAppIcon } from "@/components/site/icons";
import { VMark } from "@/components/site/Logo";
import { Reveal, WordReveal } from "@/components/site/Reveal";
import { ScrollText } from "@/components/site/ScrollText";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { PROCESS_STEPS, SERVICES } from "@/lib/services";
import { EMAIL, PHONE_DISPLAY, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vyro Marketing Agency — Websites that grow your business" },
      {
        name: "description",
        content:
          "Vyro designs and builds premium, fast, mobile-first websites that help businesses win more customers. Chat to us on WhatsApp today.",
      },
      { property: "og:title", content: "Vyro Marketing Agency — Websites that grow your business" },
      {
        property: "og:description",
        content: "Premium, fast, mobile-first websites that help businesses win more customers.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const MARQUEE = [
  "Website design",
  "Landing pages",
  "Online stores",
  "Search-ready builds",
  "Speed optimisation",
  "Mobile-first",
  "Website redesigns",
  "Clear calls to action",
];

const PROMISES = [
  {
    icon: Eye,
    title: "Honest, always",
    text: "No fake reviews, no inflated numbers, no hidden surprises. Just clear advice and good work.",
  },
  {
    icon: Zap,
    title: "Built for speed",
    text: "Slow sites lose customers. We build lean, fast pages that load quickly on any connection.",
  },
  {
    icon: Smartphone,
    title: "Mobile-first",
    text: "Most of your customers will find you on their phone, so that's where we start designing.",
  },
  {
    icon: ShieldCheck,
    title: "Privacy-respecting",
    text: "We only collect the data a site truly needs and keep third-party tracking out by default.",
  },
];

const FAQS = [
  {
    q: "How much does a new website cost?",
    a: "Every business is different, so we quote per project. Send us a message on WhatsApp or email with what you need and we'll come back with a clear quote.",
  },
  {
    q: "How long does it take to build a website?",
    a: "It depends on the size of the site and how quickly content is ready. We'll give you a realistic timeline when we agree on the scope.",
  },
  {
    q: "Will my website work on phones?",
    a: "Yes. Every website we build is designed mobile-first and tested on phones, tablets and computers.",
  },
  {
    q: "Can you redesign my existing website?",
    a: "Absolutely. We can review your current site and rebuild it into a modern, faster website that brings in more enquiries.",
  },
  {
    q: "How do I get started?",
    a: `Tap the WhatsApp button to message us on ${PHONE_DISPLAY}, or email ${EMAIL}. Tell us a little about your business and what you'd like your website to do.`,
  },
];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden pb-20 pt-32 md:pt-40">
      <div
        className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_50%_30%,black,transparent)]"
        aria-hidden="true"
      />
      <div
        className="animate-float-slow absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-primary/20 blur-[140px]"
        aria-hidden="true"
      />
      <div
        className="animate-float-slow absolute -right-40 top-60 h-[30rem] w-[30rem] rounded-full bg-brand-cyan/15 blur-[140px] [animation-delay:-7s]"
        aria-hidden="true"
      />

      <motion.div
        style={{ y, opacity: fade }}
        className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 md:px-8 lg:grid-cols-[1.05fr_1fr]"
      >
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 py-1.5 pl-1.5 pr-4 text-sm"
          >
            <span className="flex items-center gap-1 rounded-full bg-primary/15 px-2.5 py-0.5 text-xs font-semibold text-primary">
              <Sparkles className="size-3" aria-hidden="true" /> Now booking
            </span>
            <span className="text-muted-foreground">New websites for growing businesses</span>
          </motion.div>

          <h1 className="mt-7 text-balance text-5xl font-bold leading-[1.02] sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            <WordReveal text="We build websites" delay={0.15} />{" "}
            <span className="text-gradient">
              <WordReveal text="that grow" delay={0.45} />
            </span>{" "}
            <WordReveal text="your business." delay={0.6} />
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground md:text-xl"
          >
            Vyro Marketing Agency designs and builds premium, fast websites that turn visitors into
            customers — so you can get back to running your business.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8 }}
            className="mt-10 flex flex-col gap-3 sm:flex-row"
          >
            <Button asChild variant="hero" size="xl">
              <a href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon className="size-5" />
                Start your project
              </a>
            </Button>
            <Button asChild variant="glass" size="xl" className="group">
              <Link to="/services">
                Explore our services
                <ArrowRight
                  className="size-5 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </motion.div>

          <motion.ul
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.8 }}
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground"
          >
            {["Mobile-first", "Fast loading", "Search-ready"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check className="size-4 text-primary" aria-hidden="true" /> {t}
              </li>
            ))}
          </motion.ul>
        </div>

        <div className="relative lg:pl-6">
          <HeroMockup />
        </div>
      </motion.div>
    </section>
  );
}

function Marquee() {
  const items = [...MARQUEE, ...MARQUEE];
  return (
    <section aria-label="What we build" className="relative border-y border-border bg-card/40 py-6">
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <ul className="animate-marquee flex w-max gap-12 hover:[animation-play-state:paused]">
          {items.map((m, i) => (
            <li
              key={i}
              aria-hidden={i >= MARQUEE.length}
              className="flex items-center gap-12 whitespace-nowrap font-display text-xl font-semibold text-muted-foreground md:text-2xl"
            >
              {m}
              <VMark className="h-5 w-5 opacity-70" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Statement() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-28 md:px-8 md:py-40">
      <Reveal>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
          Why it matters
        </p>
      </Reveal>
      <ScrollText
        className="mt-6 font-display text-3xl font-semibold leading-[1.2] tracking-tight md:text-5xl"
        text="Your website is often the first impression a customer has of your business. If it looks outdated, loads slowly or is hard to use on a phone, they simply move on. We build websites that make people stay, trust you and get in touch."
      />
    </section>
  );
}

function Services() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            What we do
          </p>
          <h2 className="mt-4 max-w-2xl text-balance text-4xl font-bold leading-tight md:text-5xl">
            Everything you need to win customers online.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <Button asChild variant="glass" className="h-12 rounded-full px-6 group">
            <Link to="/services">
              All services{" "}
              <ArrowRight
                className="transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={(i % 3) * 0.08}>
            <SpotlightCard>
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-elevated text-primary transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                <s.icon className="size-6" aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.short}</p>
            </SpotlightCard>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="relative mx-auto max-w-7xl px-5 py-28 md:px-8">
      <Reveal className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">How we work</p>
        <h2 className="mx-auto mt-4 max-w-2xl text-balance text-4xl font-bold leading-tight md:text-5xl">
          From first message to live website.
        </h2>
      </Reveal>
      <div className="relative mt-16">
        <motion.div
          className="absolute left-0 right-0 top-7 hidden h-px origin-left bg-brand-gradient md:block"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 1.6, ease: [0.65, 0, 0.35, 1] }}
          aria-hidden="true"
        />
        <ol className="relative grid gap-5 md:grid-cols-5">
          {PROCESS_STEPS.map((s, i) => (
            <motion.li
              key={s.title}
              className="relative"
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.8, delay: 0.15 * i, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-primary/50 bg-background font-display text-lg font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </motion.li>
          ))}
        </ol>
      </div>
      <Reveal className="mt-12 text-center">
        <Link
          to="/process"
          className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          See our full process <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </Reveal>
    </section>
  );
}

function Promises() {
  return (
    <section className="mx-auto max-w-7xl px-5 py-20 md:px-8">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Our promise
          </p>
          <h2 className="mt-4 text-balance text-4xl font-bold leading-tight md:text-5xl">
            No fake reviews. <span className="text-gradient">Just honest work.</span>
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted-foreground">
            We'd rather earn your trust with how we work than with made-up star ratings. Here's what
            you can expect from us on every project.
          </p>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {PROMISES.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.08}>
              <SpotlightCard className="p-6 md:p-7">
                <p.icon className="size-7 text-primary" aria-hidden="true" />
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
              </SpotlightCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-5 py-20 md:px-8">
      <Reveal className="text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Questions</p>
        <h2 className="mt-4 text-4xl font-bold md:text-5xl">Good to know</h2>
      </Reveal>
      <Reveal delay={0.1}>
        <Accordion type="single" collapsible className="mt-12 space-y-3">
          {FAQS.map((f, i) => (
            <AccordionItem
              key={i}
              value={`q${i}`}
              className="rounded-2xl border border-border bg-card px-6 last:border-b"
            >
              <AccordionTrigger className="py-5 text-left text-base font-semibold hover:no-underline">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="pb-5 text-base leading-relaxed text-muted-foreground">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
      <Reveal delay={0.15} className="mt-10 text-center">
        <a
          href={whatsappUrl("Hi Vyro, I have a question about a website.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 font-semibold text-primary underline-offset-4 hover:underline"
        >
          <MessageCircle className="size-4" aria-hidden="true" /> Ask us anything on WhatsApp
        </a>
      </Reveal>
    </section>
  );
}

function Index() {
  return (
    <>
      <Hero />
      <Marquee />
      <Statement />
      <Services />
      <Process />
      <Promises />
      <Faq />
      <CtaSection />
    </>
  );
}
