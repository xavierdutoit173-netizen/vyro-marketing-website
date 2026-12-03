import { createFileRoute, Link } from "@tanstack/react-router";

import { LegalPage } from "@/components/site/LegalPage";
import { EMAIL, PHONE_DISPLAY } from "@/lib/site";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — Vyro Marketing Agency" },
      {
        name: "description",
        content: "The terms that apply when you use the Vyro Marketing Agency website.",
      },
      { property: "og:title", content: "Terms & Conditions — Vyro Marketing Agency" },
      {
        property: "og:description",
        content: "The terms that apply when you use the Vyro Marketing Agency website.",
      },
      { property: "og:type", content: "article" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="18 November 2026">
      <p>
        These terms apply to your use of the Vyro Marketing Agency website. By using this website
        you agree to them. If you don't agree, please don't use the website.
      </p>

      <h2>About us</h2>
      <p>
        This website is operated by Vyro Marketing Agency. You can reach us at{" "}
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a> or on WhatsApp at {PHONE_DISPLAY}.
      </p>

      <h2>Information on this website</h2>
      <p>
        The content on this website is general information about our services. We work to keep it
        accurate and up to date, but it isn't an offer or a binding quote. Nothing on this website
        is a review, testimonial or result from a client unless we clearly say so.
      </p>

      <h2>Our services</h2>
      <p>
        Every project is quoted individually. The scope, price, timeline and other terms for any
        work we do for you will be set out and agreed with you separately before work begins. If
        those agreed project terms differ from these website terms, the project terms apply to that
        work.
      </p>

      <h2>Intellectual property</h2>
      <p>
        The Vyro name, logo, design, text and graphics on this website belong to Vyro Marketing
        Agency. You may view and share links to our pages, but you may not copy, reproduce or reuse
        our content or branding without our written permission.
      </p>

      <h2>Acceptable use</h2>
      <ul>
        <li>Don't use this website for anything unlawful or harmful.</li>
        <li>
          Don't try to gain unauthorised access to the website or interfere with how it works.
        </li>
        <li>Don't send us spam or malicious content through our contact channels.</li>
      </ul>

      <h2>Links to other services</h2>
      <p>
        Our website links to services we don't control, such as WhatsApp and your email app. Their
        own terms and privacy policies apply when you use them, and we're not responsible for their
        content or practices.
      </p>

      <h2>Availability and liability</h2>
      <p>
        We aim to keep this website available and working, but we can't guarantee it will always be
        uninterrupted or error-free. To the extent the law allows, we aren't liable for any loss
        arising from your use of this website or reliance on its content. Nothing in these terms
        limits any rights you have that cannot be limited by law, including under South Africa's
        Consumer Protection Act where it applies.
      </p>

      <h2>Privacy</h2>
      <p>
        How we handle personal information is explained in our{" "}
        <Link to="/privacy">privacy policy</Link> and <Link to="/cookies">cookie policy</Link>.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms from time to time. The "last updated" date shows when they last
        changed. Continuing to use the website after a change means you accept the updated terms.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of the Republic of South Africa.</p>
    </LegalPage>
  );
}
