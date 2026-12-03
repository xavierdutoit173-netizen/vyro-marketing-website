import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";

import { WhatsAppIcon } from "@/components/site/icons";
import { PageHero } from "@/components/site/PageHero";
import { Reveal, RevealLi } from "@/components/site/Reveal";
import { SpotlightCard } from "@/components/site/SpotlightCard";
import { EMAIL, PHONE_DISPLAY, emailUrl, whatsappUrl } from "@/lib/site";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Vyro Marketing Agency — WhatsApp or Email" },
      {
        name: "description",
        content: `Start your new website with Vyro. WhatsApp us on ${PHONE_DISPLAY} or email ${EMAIL}.`,
      },
      { property: "og:title", content: "Contact Vyro Marketing Agency" },
      {
        property: "og:description",
        content: "Chat to us on WhatsApp or send an email to start your new website.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ContactPage,
});

const TIPS = [
  "Your business name and what you do",
  "Whether you need a new website or a redesign",
  "Your current website link, if you have one",
  "Anything you love (or don't) about websites you've seen",
];

function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something great together."
        intro="The quickest way to reach us is WhatsApp. Prefer email? That works too. Tell us about your business and we'll take it from there."
      />

      <section className="mx-auto grid max-w-5xl gap-6 px-5 md:grid-cols-2 md:px-8">
        <Reveal>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Chat on WhatsApp: ${PHONE_DISPLAY} (opens WhatsApp)`}
            className="block h-full rounded-3xl"
          >
            <SpotlightCard className="md:p-10">
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-gradient text-primary-foreground shadow-glow">
                  <WhatsAppIcon className="size-7" />
                </span>
                <ArrowUpRight
                  className="size-6 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                WhatsApp
              </h2>
              <p className="mt-2 font-display text-3xl font-bold md:text-4xl">{PHONE_DISPLAY}</p>
              <p className="mt-4 text-muted-foreground">
                Tap to open a chat with a message ready to send.
              </p>
            </SpotlightCard>
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <a
            href={emailUrl()}
            aria-label={`Send an email to ${EMAIL}`}
            className="block h-full rounded-3xl"
          >
            <SpotlightCard className="md:p-10">
              <div className="flex items-start justify-between">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-elevated text-primary">
                  <Mail className="size-7" aria-hidden="true" />
                </span>
                <ArrowUpRight
                  className="size-6 text-muted-foreground transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-primary"
                  aria-hidden="true"
                />
              </div>
              <h2 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                Email
              </h2>
              <p className="mt-2 break-all font-display text-xl font-bold md:text-2xl">{EMAIL}</p>
              <p className="mt-4 text-muted-foreground">
                Opens your email app so you can write to us directly.
              </p>
            </SpotlightCard>
          </a>
        </Reveal>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-24 md:px-8">
        <Reveal>
          <h2 className="text-center text-3xl font-bold md:text-4xl">Helpful things to include</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-muted-foreground">
            Only share what you're comfortable with — this just helps us give you useful advice
            faster.
          </p>
        </Reveal>
        <ul className="mt-10 space-y-3">
          {TIPS.map((t, i) => (
            <RevealLi
              key={t}
              delay={i * 0.06}
              className="flex items-center gap-4 rounded-2xl border border-border bg-card px-5 py-4"
            >
              <span className="font-display text-sm font-bold text-primary">
                {String(i + 1).padStart(2, "0")}
              </span>
              {t}
            </RevealLi>
          ))}
        </ul>
      </section>
    </>
  );
}
