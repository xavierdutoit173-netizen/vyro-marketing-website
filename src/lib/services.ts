import {
  Gauge,
  LayoutTemplate,
  Paintbrush,
  RefreshCw,
  Search,
  ShoppingBag,
  type LucideIcon,
} from "lucide-react";

export type Service = {
  slug: string;
  icon: LucideIcon;
  title: string;
  short: string;
  description: string;
  includes: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "website-design",
    icon: Paintbrush,
    title: "Custom website design",
    short: "A premium, one-of-a-kind look that makes your business the obvious choice.",
    description:
      "We design your website around your customers: what they need to see, what makes them trust you, and the one action you want them to take. No templates that look like everyone else.",
    includes: [
      "Brand-aligned visual design",
      "Clear page structure",
      "Mobile, tablet and desktop layouts",
      "Thoughtful motion and detail",
    ],
  },
  {
    slug: "website-build",
    icon: LayoutTemplate,
    title: "Website development",
    short: "Fast, secure and easy to use — built properly from the ground up.",
    description:
      "We turn the design into a real, working website that loads quickly, works on every screen and is easy for visitors to navigate and contact you.",
    includes: [
      "Fast-loading pages",
      "Accessible buttons and labels",
      "Contact and WhatsApp links",
      "Launch and hosting setup",
    ],
  },
  {
    slug: "landing-pages",
    icon: Gauge,
    title: "Landing pages",
    short: "Focused pages built to turn visitors from an ad or campaign into enquiries.",
    description:
      "Running a promotion or advertising a single service? A dedicated landing page keeps visitors focused on one clear message and one clear next step.",
    includes: ["One focused message", "Strong call to action", "Quick to launch", "Easy to update"],
  },
  {
    slug: "online-stores",
    icon: ShoppingBag,
    title: "Online stores",
    short: "Sell your products online with a store that's simple to shop and manage.",
    description:
      "We build clean, trustworthy online stores that make it easy for customers to browse, choose and buy — on their phone or their laptop.",
    includes: [
      "Product pages that sell",
      "Simple checkout flow",
      "Mobile-friendly shopping",
      "Store setup guidance",
    ],
  },
  {
    slug: "seo-foundations",
    icon: Search,
    title: "Search-ready foundations",
    short: "Built so Google can understand your site and customers can find you.",
    description:
      "Every website we build includes the technical basics search engines look for: clean structure, page titles and descriptions, fast loading and mobile-friendliness.",
    includes: [
      "Page titles and descriptions",
      "Clean, crawlable structure",
      "Social sharing previews",
      "Speed and mobile checks",
    ],
  },
  {
    slug: "redesigns",
    icon: RefreshCw,
    title: "Website redesigns",
    short: "Give your outdated website a modern, premium upgrade that earns trust.",
    description:
      "If your current site looks dated, loads slowly or doesn't bring in enquiries, we'll rebuild it into something you're proud to send customers to.",
    includes: [
      "Review of your current site",
      "Modern new design",
      "Content carried over",
      "Smooth switch-over",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    title: "Discover",
    text: "We chat on WhatsApp, email or a call to understand your business, your customers and what you want your website to achieve.",
  },
  {
    title: "Plan",
    text: "We map out the pages, the content and the key actions — then agree the scope and quote with you before we start.",
  },
  {
    title: "Design",
    text: "You see the look and feel of your new website first. We refine it together until it feels unmistakably like your business.",
  },
  {
    title: "Build",
    text: "We build your website to be fast, mobile-first and easy to use, and test it across phones, tablets and computers.",
  },
  {
    title: "Launch & grow",
    text: "We put your website live, connect your domain and show you around. Need changes later? We're one message away.",
  },
] as const;
