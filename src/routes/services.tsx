import { createFileRoute } from "@tanstack/react-router";
import { Check } from "lucide-react";

import { CtaSection } from "@/components/site/CtaSection";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealLi } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { SERVICES } from "@/lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Website Design & Development Services — Vyro Marketing Agency" },
      {
        name: "description",
        content:
          "Custom website design, development, landing pages, online stores, search-ready builds and redesigns from Vyro Marketing Agency.",
      },
      { property: "og:title", content: "Website Services — Vyro Marketing Agency" },
      {
        property: "og:description",
        content:
          "Custom design, development, landing pages, online stores and redesigns built to grow your business.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ServicesPage,
});

const EVERY_SITE = [
  "Designed for phones first",
  "Fast-loading pages",
  "WhatsApp and email buttons",
  "Clear, readable text and colours",
  "Page titles for search engines",
  "Privacy and cookie pages",
];

function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Websites designed to bring you customers."
        intro="Whether you need your first website, a fresh redesign or a page for your next campaign, we build it to look premium and work hard for your business."
      />

      <section className="mx-auto max-w-7xl space-y-6 px-5 md:px-8">
        {SERVICES.map((s, i) => (
          <Reveal key={s.slug} delay={0.05}>
            <SpotlightCard className="md:p-12">
              <div className="grid gap-8 md:grid-cols-[auto_1fr_1fr] md:items-start md:gap-12">
                <div className="flex items-center gap-4 md:flex-col md:items-start">
                  <span className="font-display text-sm font-semibold text-muted-foreground">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated text-primary transition-transform duration-500 group-hover:rotate-[-8deg] group-hover:scale-110">
                    <s.icon className="size-7" aria-hidden="true" />
                  </span>
                </div>
                <div>
                  <h2 className="text-2xl font-bold md:text-3xl">{s.title}</h2>
                  <p className="mt-4 leading-relaxed text-muted-foreground">{s.description}</p>
                </div>
                <ul className="grid gap-3 sm:grid-cols-2 md:grid-cols-1">
                  {s.includes.map((inc) => (
                    <li key={inc} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15">
                        <Check className="size-3 text-primary" aria-hidden="true" />
                      </span>
                      {inc}
                    </li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </Reveal>
        ))}
      </section>

      <section className="mx-auto max-w-7xl px-5 py-24 md:px-8">
        <Reveal className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">
            Included as standard
          </p>
          <h2 className="mx-auto mt-4 max-w-2xl text-balance text-4xl font-bold md:text-5xl">
            Every website we build comes with
          </h2>
        </Reveal>
        <ul className="mx-auto mt-12 grid max-w-4xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {EVERY_SITE.map((e, i) => (
            <RevealLi
              key={e}
              delay={i * 0.06}
              className="flex h-full items-center gap-3 rounded-2xl border border-border bg-card px-5 py-4 font-medium"
            >
              <Check className="size-5 shrink-0 text-primary" aria-hidden="true" />
              {e}
            </RevealLi>
          ))}
        </ul>
      </section>

      <CtaSection
        title="Not sure which service you need?"
        text="Message us and tell us about your business. We'll recommend the right option — honestly."
      />
    </>
  );
}
