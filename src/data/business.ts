/**
 * ============================================================================
 *  BUSINESS FACTS: fill this in for each cloned project.
 *
 *  Rule: null, '' or [] means "not confirmed", and the site then hides that
 *  claim everywhere (pages, FAQs, footer). Only enter what is true for the
 *  project. Never put these facts directly in a page.
 * ============================================================================
 */
import type { IconName } from './icons';

interface Guarantee {
  days: number;
  title: string;
  text: string;
}

interface Infrastructure {
  items: { icon: IconName; title: string; text: string }[];
  stats: { value: string; label: string }[];
}

interface Business {
  catalogue: { liveChannels: string; vodTitles: string; catchUpDays: number; countries: string };
  heroBadge: string;
  trustPoints: string[];
  trialLength: string | null;
  deliveryTime: string | null;
  deliveryChannel: string | null;
  paymentMethods: string[];
  renewalPolicy: string | null;
  planChangePolicy: string | null;
  guarantee: Guarantee | null;
  supportHours: string | null;
  responseTime: string | null;
  infrastructure: Infrastructure | null;
}

export const business: Business = {
  /* SAMPLE DATA: replace with the real catalogue of each project. */
  catalogue: {
    liveChannels: '22,000+',
    vodTitles: '45,000+',
    catchUpDays: 7,
    countries: '90+',
  },

  /* Short home page labels. Keep them factual. */
  heroBadge: '4K IPTV Streaming · Live TV & On Demand',
  trustPoints: ['4K & Full HD', 'WhatsApp Ordering', 'TV Guide Included'],

  /* NOT CONFIRMED: hidden until filled in. */
  trialLength: null, // e.g. '24-hour'
  deliveryTime: null, // e.g. 'within 2 hours'
  deliveryChannel: null, // e.g. 'WhatsApp' or 'email'
  paymentMethods: [], // e.g. ['Visa', 'PayPal']
  renewalPolicy: null, // full sentence, added to the renewal FAQ
  planChangePolicy: null, // full sentence, added to the upgrade FAQ
  guarantee: {
    days: 7,
    title: '7-Day Refund Guarantee',
    text: 'If your playlist stops working and our team cannot fix it within 7 days, message us on WhatsApp and we refund your subscription.',
  },
  supportHours: null, // e.g. '9:00 - 22:00, every day'
  responseTime: null, // e.g. 'under 1 hour'
  infrastructure: null, // server facts for the Features page: { items: [...], stats: [...] }
};
