/**
 * ============================================================================
 *  SITE CONFIGURATION — the single source of truth for this template.
 *  Change the values below to rebrand the whole website: name, contact
 *  channels, pricing, navigation and footer links.
 *  Business claims (delivery, payment, support, guarantees...) live in business.ts.
 *
 *  Text is written in both languages: t('English', 'Ελληνικά').
 *  Internal links are written without a language and get one from link().
 * ============================================================================
 */

import { getBusiness } from './business';
import { localPath, translator, type Lang } from '../i18n';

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
  /** Free setup assistance is part of this plan. */
  setupAssistance: boolean;
  /** Highlighted "Best Value" card. */
  highlighted: boolean;
  features: string[];
  ctaLabel: string;
}

export interface FooterColumn {
  title: string;
  links: NavLink[];
}

/* ----------------------------------------------------------------------------
 * Brand & contact — language-independent values
 * ------------------------------------------------------------------------- */

const whatsappNumber = '212617984899'; // International format, digits only.

/**
 * Build a WhatsApp click-to-chat link with a pre-filled message.
 * Migrated callers pass a localised message from getSite(lang).
 */
const fallbackMessage = "Hi! I'm interested in your IPTV service. Can you help me get started?";

export function whatsappLink(message: string = fallbackMessage): string {
  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
}

/** Prices are the same in both languages. */
const prices = [
  { id: '1-month', months: 1, price: 15 },
  { id: '3-months', months: 3, price: 35 },
  { id: '6-months', months: 6, price: 45 },
  { id: '12-months', months: 12, price: 70 },
];

const monthlyBase = prices[0]!.price;

/** Whole amounts print without decimals (€15); others keep two (€11.67). */
export function formatPrice(value: number): string {
  const amount = Number.isInteger(value) ? String(value) : value.toFixed(2);
  return `€${amount}`;
}

/** Effective price per month for a plan. */
export function perMonth(plan: { price: number; months: number }): number {
  return plan.price / plan.months;
}

/** Percentage saved compared with paying the 1-month price every month. */
export function savingsPercent(plan: { price: number; months: number }): number {
  const full = monthlyBase * plan.months;
  return Math.round(((full - plan.price) / full) * 100);
}

/** "A, B or C" */
export function joinWith(items: (string | number)[], word: string): string {
  return items.length < 2 ? items.join('') : `${items.slice(0, -1).join(', ')} ${word} ${items.at(-1)}`;
}

/* ----------------------------------------------------------------------------
 * The whole configuration, in one language
 * ------------------------------------------------------------------------- */

export function getSite(lang: Lang) {
  const t = translator(lang);
  const link = (path: string) => localPath(lang, path);
  const business = getBusiness(lang);
  const { liveChannels, vodTitles, catchUpDays } = business.catalogue;

  const whatsappMessage = t(
    "Hi! I'm interested in your IPTV service. Can you help me get started?",
    'Γεια σας! Ενδιαφέρομαι για την υπηρεσία IPTV σας. Μπορείτε να με βοηθήσετε να ξεκινήσω;'
  );
  const trialMessage = t(
    "Hi! I'd like to request a free IPTV trial, please.",
    'Γεια σας! Θα ήθελα να ζητήσω μια δωρεάν δοκιμή IPTV.'
  );

  /** e.g. "1, 3, 6 or 12 months" */
  const planLengths = `${joinWith(
    prices.map((p) => p.months),
    t('or', 'ή')
  )} ${t('months', 'μήνες')}`;

  const pricing: PricingPlan[] = [
    {
      ...prices[0]!,
      name: t('1 Month', '1 Μήνας'),
      setupAssistance: false,
      highlighted: false,
      ctaLabel: t('Choose 1 Month', 'Επιλογή 1 Μήνα'),
      features: [
        t(`${liveChannels} live channels`, `${liveChannels} ζωντανά κανάλια`),
        t(`${vodTitles} movies & series`, `${vodTitles} ταινίες & σειρές`),
        t('4K / FHD / HD quality', 'Ποιότητα 4K / FHD / HD'),
        t('Full EPG TV guide', 'Πλήρες πρόγραμμα TV (EPG)'),
        t('WhatsApp support', 'Υποστήριξη στο WhatsApp'),
      ],
    },
    {
      ...prices[1]!,
      name: t('3 Months', '3 Μήνες'),
      setupAssistance: false,
      highlighted: false,
      ctaLabel: t('Choose 3 Months', 'Επιλογή 3 Μηνών'),
      features: [
        t('Everything in 1 Month', 'Όλα του πακέτου 1 Μήνα'),
        t(`${catchUpDays}-day catch-up TV`, `Catch-up TV ${catchUpDays} ημερών`),
        t('Live sports & PPV events', 'Ζωντανός αθλητισμός & PPV'),
        t('WhatsApp support', 'Υποστήριξη στο WhatsApp'),
      ],
    },
    {
      ...prices[2]!,
      name: t('6 Months', '6 Μήνες'),
      setupAssistance: true,
      badge: t('Popular', 'Δημοφιλές'),
      highlighted: false,
      ctaLabel: t('Choose 6 Months', 'Επιλογή 6 Μηνών'),
      features: [
        t('Everything in 3 Months', 'Όλα του πακέτου 3 Μηνών'),
        t('Adult content lock / parental PIN', 'Γονικός έλεγχος με PIN'),
        t('Free app setup assistance', 'Δωρεάν βοήθεια στην εγκατάσταση'),
        t('WhatsApp support', 'Υποστήριξη στο WhatsApp'),
      ],
    },
    {
      ...prices[3]!,
      name: t('12 Months', '12 Μήνες'),
      setupAssistance: true,
      badge: t('Best Value', 'Καλύτερη Αξία'),
      highlighted: true,
      ctaLabel: t('Get Best Value', 'Επιλογή 12 Μηνών'),
      features: [
        t('Everything in 6 Months', 'Όλα του πακέτου 6 Μηνών'),
        t('Early access to new features', 'Πρώιμη πρόσβαση σε νέες λειτουργίες'),
        t('WhatsApp support', 'Υποστήριξη στο WhatsApp'),
      ],
    },
  ];

  const siteConfig = {
    brand: {
      name: 'IPTV Greek',
      shortName: 'IPTV Greek',
      tagline: t('Premium IPTV, thoughtfully delivered.', 'Premium IPTV, με προσοχή στη λεπτομέρεια.'),
      description: t(
        `IPTV Greek is a premium IPTV service with ${liveChannels} live channels and ${vodTitles} movies & series in up to 4K, on every major device.`,
        `Το IPTV Greek είναι μια premium υπηρεσία IPTV με ${liveChannels} ζωντανά κανάλια και ${vodTitles} ταινίες και σειρές έως 4K, σε κάθε βασική συσκευή.`
      ),
      logoText: 'IPTV',
      logoAccent: ' Greek',
      logoMarkSrc: '/logo-mark.png',
      logoMark: 'G',
    },

    seo: {
      titleTemplate: '%s · IPTV Greek',
      defaultTitle: t(
        'IPTV Greek — Premium 4K IPTV for Every Screen',
        'IPTV Greek — Premium 4K IPTV για κάθε οθόνη'
      ),
      ogImage: '/og-image.png',
      twitterHandle: '',
    },

    contact: {
      email: '',
      whatsappNumber,
      whatsappDisplay: '+212 617-984899',
      whatsappMessage,
      trialMessage,
      telegramHandle: '',
    },

    forms: {
      contactEndpoint: '',
    },

    currency: { symbol: '€', code: 'EUR' },

    devicePolicy: {
      devices: 3,
      detail: t(
        'Use your playlist on up to 3 devices — one device can watch at a time.',
        'Χρησιμοποιήστε τη λίστα σας σε έως 3 συσκευές — μία συσκευή παρακολουθεί κάθε φορά.'
      ),
      multiScreenTitle: t(
        'Want 2 or 3 devices watching at the same time?',
        'Θέλετε 2 ή 3 συσκευές ταυτόχρονα;'
      ),
      multiScreenText: t(
        'Text us on WhatsApp and we will set up a multi-screen plan for you.',
        'Στείλτε μας μήνυμα στο WhatsApp και θα σας ετοιμάσουμε πακέτο πολλαπλών οθονών.'
      ),
      multiScreenMessage: t(
        "Hi! I'd like 2 or 3 devices to watch at the same time. Can you tell me the price?",
        'Γεια σας! Θα ήθελα 2 ή 3 συσκευές ταυτόχρονα. Μπορείτε να μου πείτε την τιμή;'
      ),
    },

    pricing,

    planComparison: [
      { label: t('Live channels', 'Ζωντανά κανάλια'), value: liveChannels },
      { label: t('Movies & series (VOD)', 'Ταινίες & σειρές (VOD)'), value: vodTitles },
      { label: t('4K / FHD / HD quality', 'Ποιότητα 4K / FHD / HD') },
      { label: t('Full EPG TV guide', 'Πλήρες πρόγραμμα TV (EPG)') },
      {
        label: t(`${catchUpDays}-day catch-up TV`, `Catch-up TV ${catchUpDays} ημερών`),
        plans: ['3-months', '6-months', '12-months'],
      },
      {
        label: t('Live sports & PPV events', 'Ζωντανός αθλητισμός & PPV'),
        plans: ['3-months', '6-months', '12-months'],
      },
      { label: t('Parental PIN lock', 'Γονικός έλεγχος με PIN'), plans: ['6-months', '12-months'] },
      { label: t('Early access to new features', 'Πρώιμη πρόσβαση σε νέες λειτουργίες'), plans: ['12-months'] },
      { label: t('WhatsApp support', 'Υποστήριξη στο WhatsApp') },
    ] as { label: string; value?: string; plans?: string[] }[],

    nav: [
      { label: t('Home', 'Αρχική'), href: link('/') },
      { label: t('Features', 'Υπηρεσίες'), href: link('/features') },
      { label: t('Pricing', 'Τιμές'), href: link('/pricing') },
      { label: t('Devices', 'Συσκευές'), href: link('/devices') },
      { label: t('Blog', 'Blog'), href: link('/blog') },
      { label: t('FAQ', 'Συχνές ερωτήσεις'), href: link('/faq') },
      { label: t('Contact', 'Επικοινωνία'), href: link('/contact') },
      {
        label: t('More', 'Περισσότερα'),
        children: [
          { label: t('About', 'Σχετικά'), href: link('/about') },
          { label: t('Terms', 'Όροι'), href: link('/terms') },
          { label: t('Refund', 'Επιστροφές'), href: link('/refund') },
          { label: t('Privacy', 'Απόρρητο'), href: link('/privacy') },
        ],
      },
    ] satisfies NavItem[],

    navCtas: {
      trial: { label: t('Free Trial', 'Δωρεάν δοκιμή'), href: whatsappLink(trialMessage) },
      primary: { label: t('Get Started', 'Ξεκινήστε'), href: whatsappLink(whatsappMessage) },
    },

    footer: {
      columns: [
        {
          title: t('Service', 'Υπηρεσία'),
          links: [
            { label: t('Features', 'Υπηρεσίες'), href: link('/features') },
            { label: t('Pricing', 'Τιμές'), href: link('/pricing') },
            { label: t('Supported Devices', 'Συμβατές συσκευές'), href: link('/devices') },
            { label: t('Free Trial', 'Δωρεάν δοκιμή'), href: whatsappLink(trialMessage) },
          ],
        },
        {
          title: t('Resources', 'Χρήσιμα'),
          links: [
            { label: t('Blog', 'Blog'), href: link('/blog') },
            { label: t('Support FAQ', 'Συχνές ερωτήσεις'), href: link('/faq') },
            { label: t('Billing FAQ', 'Ερωτήσεις χρέωσης'), href: `${link('/pricing')}#faq` },
            { label: t('Devices FAQ', 'Ερωτήσεις συσκευών'), href: `${link('/devices')}#faq` },
          ],
        },
        {
          title: t('Company', 'Εταιρεία'),
          links: [
            { label: t('About Us', 'Σχετικά με εμάς'), href: link('/about') },
            { label: t('Contact', 'Επικοινωνία'), href: link('/contact') },
            ...(business.guarantee
              ? [{ label: t('Refund Policy', 'Πολιτική επιστροφών'), href: link('/refund') }]
              : []),
            { label: t('Terms of Service', 'Όροι χρήσης'), href: link('/terms') },
            { label: t('Privacy Policy', 'Πολιτική απορρήτου'), href: link('/privacy') },
          ],
        },
      ] satisfies FooterColumn[],
      disclaimer: t(
        'IPTV Greek provides streaming access and technical support. Subscribers are responsible for complying with the laws and regulations of their country.',
        'Το IPTV Greek παρέχει πρόσβαση streaming και τεχνική υποστήριξη. Οι συνδρομητές είναι υπεύθυνοι για την τήρηση των νόμων και κανονισμών της χώρας τους.'
      ),
    },
  };

  /** WhatsApp link with an order message for a specific plan. */
  const planOrderLink = (plan: PricingPlan): string =>
    whatsappLink(
      t(
        `Hi! I'd like to order the ${plan.name} IPTV plan (${formatPrice(plan.price)}).`,
        `Γεια σας! Θα ήθελα να παραγγείλω το πακέτο IPTV ${plan.name} (${formatPrice(plan.price)}).`
      )
    );

  return { siteConfig, planLengths, planOrderLink, link, t };
}

export type Plan = PricingPlan;
