import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Mail } from "lucide-react";

import { EMAIL, NAV_LINKS, PHONE_DISPLAY, emailUrl, whatsappUrl } from "@/lib/site";

import { openCookieSettings } from "./CookieBanner";
import { WhatsAppIcon } from "./icons";
import { Logo } from "./Logo";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-24 overflow-hidden border-t border-border bg-card/40">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-12 md:px-8">
        <div className="md:col-span-5">
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
            We design and build fast, beautiful websites that help businesses win more customers.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
            Explore
          </h2>
          <ul className="mt-4 space-y-2.5">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-2">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
            Legal
          </h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <Link
                to="/privacy"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Privacy policy
              </Link>
            </li>
            <li>
              <Link
                to="/terms"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Terms &amp; conditions
              </Link>
            </li>
            <li>
              <Link
                to="/cookies"
                className="text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Cookie policy
              </Link>
            </li>
            <li>
              <button
                type="button"
                onClick={openCookieSettings}
                className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                Cookie settings
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3">
          <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">
            Talk to us
          </h2>
          <ul className="mt-4 space-y-3">
            <li>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <WhatsAppIcon className="size-4 text-primary" />
                WhatsApp {PHONE_DISPLAY}
                <ArrowUpRight
                  className="size-3.5 opacity-0 transition-opacity group-hover:opacity-100"
                  aria-hidden="true"
                />
              </a>
            </li>
            <li>
              <a
                href={emailUrl()}
                className="inline-flex items-center gap-2 break-all text-sm text-muted-foreground transition-colors hover:text-primary"
              >
                <Mail className="size-4 shrink-0 text-primary" aria-hidden="true" />
                {EMAIL}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-5 py-6 text-xs text-muted-foreground md:flex-row md:items-center md:justify-between md:px-8">
          <p>© {year} Vyro Marketing Agency. All rights reserved.</p>
          <p>Designed &amp; built in-house by Vyro.</p>
        </div>
      </div>

      <p
        aria-hidden="true"
        className="pointer-events-none select-none text-center font-display text-[22vw] font-bold leading-[0.8] tracking-tighter text-foreground/[0.03]"
      >
        VYRO
      </p>
    </footer>
  );
}
