import { createFileRoute, Link } from "@tanstack/react-router";

import { openCookieSettings } from "@/components/site/CookieBanner";
import { LegalPage } from "@/components/site/LegalPage";
import { EMAIL } from "@/lib/site";

export const Route = createFileRoute("/cookies")({
  head: () => ({
    meta: [
      { title: "Cookie Policy — Vyro Marketing Agency" },
      {
        name: "description",
        content:
          "Vyro Marketing Agency uses no tracking or advertising cookies. See exactly what our website stores and how to change your choice.",
      },
      { property: "og:title", content: "Cookie Policy — Vyro Marketing Agency" },
      {
        property: "og:description",
        content: "No tracking or advertising cookies — here's exactly what our website stores.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: CookiesPage,
});

function CookiesPage() {
  return (
    <LegalPage title="Cookie Policy" updated="18 November 2026">
      <p>
        Cookies are small files websites save on your device. Similar technologies, like your
        browser's local storage, work in a similar way. This page explains exactly what our website
        uses — which is very little.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>We don't use cookies for analytics, advertising or tracking.</li>
        <li>Our analytics (provided by Lovable) works without cookies and doesn't identify you.</li>
        <li>We store one entry in your browser to remember your cookie choice.</li>
        <li>
          We don't embed third-party content (maps, videos, social feeds) and our fonts are
          self-hosted.
        </li>
      </ul>

      <h2>What we store</h2>
      <div className="overflow-x-auto rounded-2xl border border-border">
        <table className="w-full min-w-[540px] text-left text-sm">
          <caption className="sr-only">Items stored in your browser by this website</caption>
          <thead className="bg-card text-foreground">
            <tr>
              <th scope="col" className="px-4 py-3 font-semibold">
                Name
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Type
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Purpose
              </th>
              <th scope="col" className="px-4 py-3 font-semibold">
                Kept for
              </th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <td className="px-4 py-3">
                <code>cookie_consent_analytics</code>
              </td>
              <td className="px-4 py-3">Local storage (necessary)</td>
              <td className="px-4 py-3">
                Remembers whether you accepted or rejected analytics. Never sent to anyone.
              </td>
              <td className="px-4 py-3">Up to 12 months</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Analytics without cookies</h2>
      <p>
        Lovable's analytics counts page visits, time on page, page speed and errors without cookies
        and without identifying anyone. If you accept analytics (or if you're outside the EU/EEA,
        the UK, Switzerland and Canada and haven't rejected it), it also records which buttons and
        links are clicked. If your browser sends a Global Privacy Control signal, clicks are never
        recorded. Full details are in our <Link to="/privacy">privacy policy</Link>.
      </p>

      <h2>Third-party sites</h2>
      <p>
        When you tap a WhatsApp button, you leave our website and go to WhatsApp, which may use its
        own cookies under its own policy. Nothing from WhatsApp loads on our pages until you tap.
      </p>

      <h2>Changing your choice</h2>
      <p>
        You can change your choice at any time in{" "}
        <button
          type="button"
          onClick={openCookieSettings}
          className="cursor-pointer font-medium text-primary underline underline-offset-4"
        >
          Cookie settings
        </button>
        , also linked in the footer of every page. You can also clear your browser's site data to
        remove the stored choice.
      </p>

      <h2>Questions</h2>
      <p>
        Email us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
