import { createFileRoute, Link } from "@tanstack/react-router";

import { openCookieSettings } from "@/components/site/CookieBanner";
import { LegalPage } from "@/components/site/LegalPage";
import { EMAIL, PHONE_DISPLAY } from "@/lib/site";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — Vyro Marketing Agency" },
      {
        name: "description",
        content:
          "How Vyro Marketing Agency handles personal information: what we collect, why, who receives it and your choices.",
      },
      { property: "og:title", content: "Privacy Policy — Vyro Marketing Agency" },
      {
        property: "og:description",
        content: "What information our website collects, why, and the choices you have.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="18 November 2026">
      <p>
        Vyro Marketing Agency ("Vyro", "we", "us") respects your privacy. This policy explains what
        information our website collects, why we collect it, who receives it and the choices you
        have. We aim to collect only what is necessary.
      </p>

      <h2>Who we are</h2>
      <p>
        Vyro Marketing Agency builds websites for businesses. You can contact us about privacy at{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or on WhatsApp at {PHONE_DISPLAY}.
      </p>

      <h2>What we don't do</h2>
      <ul>
        <li>
          We have no contact forms, sign-ups or accounts on this website, so we don't ask you to
          type in personal details here.
        </li>
        <li>We don't use advertising tags, retargeting pixels or social media trackers.</li>
        <li>
          We don't embed third-party content such as maps, videos or social feeds. Our fonts are
          hosted on our own website, not loaded from Google or another font service.
        </li>
        <li>We don't sell your personal information.</li>
      </ul>

      <h2>Information you send us directly</h2>
      <p>
        When you contact us on WhatsApp or by email, we receive whatever you choose to send, such as
        your name, phone number, email address and details about your business. We use this only to
        reply to you, prepare a quote and deliver any work you ask us for. We keep it for as long as
        needed for those purposes and any legal or accounting requirements.
      </p>
      <ul>
        <li>
          <strong>WhatsApp:</strong> tapping a WhatsApp button opens WhatsApp, which is run by
          WhatsApp LLC (part of Meta). Your chat is handled under WhatsApp's own privacy policy.
          Nothing is sent to WhatsApp until you tap the button.
        </li>
        <li>
          <strong>Email:</strong> tapping an email link opens your own email app. Our inbox is
          provided by Google (Gmail), so emails you send us are handled under Google's privacy
          policy as well as this one.
        </li>
      </ul>

      <h2>Website analytics</h2>
      <p>
        We use Lovable's built-in visitor analytics to understand how our website is used so we can
        improve it. It uses no cookies, stores nothing on your device, doesn't keep IP addresses and
        doesn't identify you. Lovable collects this data for us.{" "}
        <a href="https://lovable.dev/privacy" target="_blank" rel="noopener noreferrer">
          Lovable's privacy policy
        </a>{" "}
        explains how it handles it.
      </p>
      <p>On this website it records:</p>
      <ul>
        <li>
          the pages visited and where visitors came from (for example, a search engine or another
          website);
        </li>
        <li>
          the visitor's country, browser, operating system and device type (desktop, mobile or
          tablet);
        </li>
        <li>how long visitors stay, how fast pages load, and errors;</li>
        <li>which buttons and links are clicked.</li>
      </ul>
      <p>Detailed data is kept for 90 days. Daily summaries are kept for a year.</p>

      <h3>When clicks are recorded</h3>
      <ul>
        <li>
          If you are in the EU/EEA, the UK, Switzerland or Canada, clicks are recorded only after
          you accept analytics in our cookie banner.
        </li>
        <li>
          Everywhere else, clicks are recorded unless your browser sends a Global Privacy Control
          signal.
        </li>
        <li>
          If your browser sends Global Privacy Control, clicks are never recorded, even if you
          accept.
        </li>
      </ul>
      <p>
        Page visits, time on page, page speed and errors are recorded for every visitor, without
        cookies and without identifying anyone.
      </p>
      <p>
        Your choice is saved in your browser for up to 12 months. You can change it at any time in{" "}
        <button
          type="button"
          onClick={openCookieSettings}
          className="cursor-pointer font-medium text-primary underline underline-offset-4"
        >
          Cookie settings
        </button>
        .
      </p>

      <h2>Information stored in your browser</h2>
      <p>
        We save one small entry in your browser's local storage (named{" "}
        <code>cookie_consent_analytics</code>) to remember your cookie choice so we don't ask you
        again on every page. It contains only your choice and the date you made it, and it never
        leaves your device. To work out whether to show the cookie banner, your browser asks our own
        website which country your connection comes from; this answer is used on the spot and not
        stored. See our <Link to="/cookies">cookie policy</Link> for details.
      </p>

      <h2>Hosting</h2>
      <p>
        Our website is hosted by Lovable. To deliver pages to you securely, the hosting service
        necessarily processes technical connection information, such as your IP address and browser
        details, when you visit.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live, data protection laws — such as South Africa's Protection of
        Personal Information Act (POPIA) or the GDPR in Europe — may give you the right to ask what
        personal information we hold about you, to have it corrected or deleted, and to object to
        how we use it. To make a request, contact us at <a href={`mailto:${EMAIL}`}>{EMAIL}</a>. You
        may also complain to the data protection authority in your country, such as South Africa's
        Information Regulator.
      </p>

      <h2>Security</h2>
      <p>
        We take reasonable steps to protect the information you share with us. No method of sending
        or storing information online is completely secure, so please avoid sending sensitive
        information unless it's needed.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The "last updated" date at the top shows when
        it last changed.
      </p>
    </LegalPage>
  );
}
