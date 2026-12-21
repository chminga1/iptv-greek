/**
 * ============================================================================
 *  SITE CONFIGURATION — the single source of truth for this template.
 *  Change the values below to rebrand the whole website: name, contact
 *  channels, pricing, navigation and footer links.
 *  Business claims (delivery, payment, support, guarantees...) live in business.ts.
 * ============================================================================
 */

import { business } from './business';

/* ----------------------------------------------------------------------------
 * Types
 * ------------------------------------------------------------------------- */

export interface NavLink {
  label: string;
  href: string;
}

/** A nav entry that opens a small menu instead of navigating. */
export interface NavGroup {
  label: string;
  children: NavLink[];
}

export type NavItem = NavLink | NavGroup;

/** Narrowing helper used by the navbar. */
export function isNavGroup(item: NavItem): item is NavGroup {
  return 'children' in item;
}

export interface PricingPlan {
  id: string;
  name: string;
  months: number;
  /** Total price charged for the whole period. */
  price: number;
  badge?: string;
  /** Free setup assistance is part of this plan. Drives the comparison table and the Devices FAQ. */
  setupAssistance: boolean;
  /** Highlighted "Best Value" card (dark forest background + gold CTA). */
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

/* ----------------------------------------------------------------------------
 * Brand & contact
 * ------------------------------------------------------------------------- */

const whatsappNumber = '212617984899'; // International format, digits only (no + or leading 0).

/** Messages typed in for the visitor when WhatsApp opens. */
const whatsappMessage = "Hi! I'm interested in your IPTV service. Can you help me get started?";
const trialMessage = "Hi! I'd like to request a free IPTV trial, please.";

/** Build a WhatsApp click-to-chat link with a pre-filled message. */
export function whatsappLink(message: string = whatsappMessage): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const siteConfig = {
  brand: {
    name: 'IPTV Greek',
    shortName: 'IPTV Greek',
    tagline: 'Premium IPTV, thoughtfully delivered.',
    description: `IPTV Greek is a premium IPTV service with ${business.catalogue.liveChannels} live channels and ${business.catalogue.vodTitles} movies & series in up to 4K, on every major device.`,
    /** Text used for the wordmark next to the logo icon. */
    logoText: 'IPTV',
    logoAccent: ' Greek',
    /**
     * Logo mark image, root-relative (a file in public/). Empty falls back to
     * the `logoMark` initial drawn on a navy tile.
     */
    logoMarkSrc: '/logo-mark.png',
    /** Initial shown inside the logo mark when logoMarkSrc is empty. */
    logoMark: 'G',
  },

  seo: {
    titleTemplate: '%s · IPTV Greek',
    defaultTitle: 'IPTV Greek — Premium 4K IPTV for Every Screen',
    /** Absolute or root-relative path to the default social sharing image. */
    ogImage: '/og-image.png',
    /** e.g. '@yourbrand'. Leave empty to omit the tag. */
    twitterHandle: '',
    locale: 'en_US',
  },

  contact: {
    /** Leave empty to hide email everywhere. */
    email: '',
    whatsappNumber,
    whatsappDisplay: '+212 617-984899',
    whatsappMessage,
    trialMessage,
    /** Handle without @. Leave empty to hide Telegram everywhere. */
    telegramHandle: '',
  },

  /**
   * Endpoint the contact form POSTs JSON to. While empty, the form is NOT shown,
   * because it could not deliver anything. The page offers WhatsApp links instead.
   */
  forms: {
    contactEndpoint: '',
  },

  /* --------------------------------------------------------------------------
   * Pricing — savings are calculated automatically against the monthly plan.
   * ----------------------------------------------------------------------- */
  currency: { symbol: '€', code: 'EUR' },

  /**
   * Device rule (same for every plan): one playlist can be installed on up to
   * 3 devices, but only one device can stream at a time.
   */
  devicePolicy: {
    devices: 3,
    detail: 'Use your playlist on up to 3 devices — one device can watch at a time.',
    multiScreenTitle: 'Want 2 or 3 devices watching at the same time?',
    multiScreenText: 'Text us on WhatsApp and we will set up a multi-screen plan for you.',
    multiScreenMessage: "Hi! I'd like 2 or 3 devices to watch at the same time. Can you tell me the price?",
  },

  pricing: [
    {
      id: '1-month',
      name: '1 Month',
      months: 1,
      price: 15,
      setupAssistance: false,
      highlighted: false,
      ctaLabel: 'Choose 1 Month',
      features: [
        `${business.catalogue.liveChannels} live channels`,
        `${business.catalogue.vodTitles} movies & series`,
        '4K / FHD / HD quality',
        'Full EPG TV guide',
        'WhatsApp support',
      ],
    },
    {
      id: '3-months',
      name: '3 Months',
      months: 3,
      price: 35,
      setupAssistance: false,
      highlighted: false,
      ctaLabel: 'Choose 3 Months',
      features: [
        'Everything in 1 Month',
        `${business.catalogue.catchUpDays}-day catch-up TV`,
        'Live sports & PPV events',
        'WhatsApp support',
      ],
    },
    {
      id: '6-months',
      name: '6 Months',
      months: 6,
      price: 45,
      setupAssistance: true,
      badge: 'Popular',
      highlighted: false,
      ctaLabel: 'Choose 6 Months',
      features: [
        'Everything in 3 Months',
        'Adult content lock / parental PIN',
        'Free app setup assistance',
        'WhatsApp support',
      ],
    },
    {
      id: '12-months',
      name: '12 Months',
      months: 12,
      price: 70,
      setupAssistance: true,
      badge: 'Best Value',
      highlighted: true,
      ctaLabel: 'Get Best Value',
      features: [
        'Everything in 6 Months',
        'Early access to new features',
        'WhatsApp support',
      ],
    },
  ] satisfies PricingPlan[] as PricingPlan[],

  /**
   * Rows of the plan comparison table. A row without `plans` applies to every plan.
   * Device, setup assistance and price rows are added automatically.
   */
  planComparison: [
    { label: 'Live channels', value: business.catalogue.liveChannels },
    { label: 'Movies & series (VOD)', value: business.catalogue.vodTitles },
    { label: '4K / FHD / HD quality' },
    { label: 'Full EPG TV guide' },
    { label: `${business.catalogue.catchUpDays}-day catch-up TV`, plans: ['3-months', '6-months', '12-months'] },
    { label: 'Live sports & PPV events', plans: ['3-months', '6-months', '12-months'] },
    { label: 'Parental PIN lock', plans: ['6-months', '12-months'] },
    { label: 'Early access to new features', plans: ['12-months'] },
    { label: 'WhatsApp support' },
  ] as { label: string; value?: string; plans?: string[] }[],

  /* --------------------------------------------------------------------------
   * Navigation
   * ----------------------------------------------------------------------- */
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Devices', href: '/devices' },
    { label: 'Blog', href: '/blog' },
    { label: 'FAQ', href: '/faq' },
    { label: 'Contact', href: '/contact' },
    {
      label: 'More',
      children: [
        { label: 'About', href: '/about' },
        { label: 'Terms', href: '/terms' },
        { label: 'Refund', href: '/refund' },
        { label: 'Privacy', href: '/privacy' },
      ],
    },
  ] satisfies NavItem[],

  /** Both buttons open WhatsApp; messages are set at the top of this file. */
  navCtas: {
    trial: { label: 'Free Trial', href: whatsappLink(trialMessage) },
    primary: { label: 'Get Started', href: whatsappLink(whatsappMessage) },
  },

  footer: {
    columns: [
      {
        title: 'Service',
        links: [
          { label: 'Features', href: '/features' },
          { label: 'Pricing', href: '/pricing' },
          { label: 'Supported Devices', href: '/devices' },
          { label: 'Free Trial', href: whatsappLink(trialMessage) },
        ],
      },
      {
        title: 'Resources',
        links: [
          { label: 'Blog', href: '/blog' },
          { label: 'Support FAQ', href: '/faq' },
          { label: 'Billing FAQ', href: '/pricing#faq' },
          { label: 'Devices FAQ', href: '/devices#faq' },
        ],
      },
      {
        title: 'Company',
        links: [
          { label: 'About Us', href: '/about' },
          { label: 'Contact', href: '/contact' },
          ...(business.guarantee ? [{ label: 'Refund Policy', href: '/refund' }] : []),
          { label: 'Terms of Service', href: '/terms' },
          { label: 'Privacy Policy', href: '/privacy' },
        ],
      },
    ] satisfies FooterColumn[],
    disclaimer:
      'IPTV Greek provides streaming access and technical support. Subscribers are responsible for complying with the laws and regulations of their country.',
  },
};

/* ----------------------------------------------------------------------------
 * Pricing helpers
 * ------------------------------------------------------------------------- */

export type Plan = PricingPlan;

const monthlyBase = siteConfig.pricing[0]?.price ?? 0;

/** Whole amounts print without decimals (€15); others keep two (€11.67). */
export function formatPrice(value: number): string {
  const amount = Number.isInteger(value) ? String(value) : value.toFixed(2);
  return `${siteConfig.currency.symbol}${amount}`;
}

/** WhatsApp link with an order message for a specific plan. */
export function planOrderLink(plan: Plan): string {
  return whatsappLink(`Hi! I'd like to order the ${plan.name} IPTV plan (${formatPrice(plan.price)}).`);
}

/** "A, B or C" */
export function joinWith(items: (string | number)[], word: 'and' | 'or'): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${word} ${items.at(-1)}`;
}

/** e.g. "1, 3, 6 or 12 months" */
export const planLengths = `${joinWith(siteConfig.pricing.map((p) => p.months), 'or')} months`;

/** Effective price per month for a plan. */
export function perMonth(plan: Plan): number {
  return plan.price / plan.months;
}

/** Percentage saved compared with paying the 1-month price every month. */
export function savingsPercent(plan: Plan): number {
  const full = monthlyBase * plan.months;
  return Math.round(((full - plan.price) / full) * 100);
}
