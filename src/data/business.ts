/**
 * ============================================================================
 *  BUSINESS FACTS: fill this in for each cloned project.
 *
 *  Rule: null, '' or [] means "not confirmed", and the site then hides that
 *  claim everywhere (pages, FAQs, footer). Only enter what is true for the
 *  project. Never put these facts directly in a page.
 *
 *  Text is written in both languages: t('English', 'Ελληνικά').
 *  Numbers and dates are the same in both, so they are written once.
 * ============================================================================
 */
import type { IconName } from './icons';
import { translator, type Lang } from '../i18n';

interface Guarantee {
  days: number;
  title: string;
  text: string;
}

interface Infrastructure {
  items: { icon: IconName; title: string; text: string }[];
  stats: { value: string; label: string }[];
}

export interface Business {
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

/** The business facts, in one language. */
export function getBusiness(lang: Lang): Business {
  const t = translator(lang);

  return {
    /* Confirmed catalogue figures. */
    catalogue: {
      liveChannels: '45,000+',
      vodTitles: '75,000+',
      catchUpDays: 7,
      countries: '90+',
    },

    /* Short home page labels. Keep them factual. */
    heroBadge: t('4K IPTV Streaming · Live TV & On Demand', 'Streaming IPTV 4K · Ζωντανή TV & On Demand'),
    trustPoints: [
      t('4K & Full HD', '4K & Full HD'),
      t('WhatsApp Ordering', 'Παραγγελία στο WhatsApp'),
      t('TV Guide Included', 'Με πρόγραμμα TV'),
    ],

    /* NOT CONFIRMED: hidden until filled in. */
    trialLength: null, // e.g. t('24-hour', '24ωρη')
    deliveryTime: null, // e.g. t('within 2 hours', 'μέσα σε 2 ώρες')
    deliveryChannel: null, // e.g. 'WhatsApp'
    paymentMethods: [], // e.g. ['Visa', 'PayPal']
    renewalPolicy: null, // full sentence, added to the renewal FAQ
    planChangePolicy: null, // full sentence, added to the upgrade FAQ
    supportHours: null, // e.g. '9:00 - 22:00'
    responseTime: null, // e.g. t('under 1 hour', 'κάτω από 1 ώρα')
    infrastructure: null, // server facts for the Features page

    /* CONFIRMED. */
    guarantee: {
      days: 7,
      title: t('7-Day Refund Guarantee', 'Εγγύηση Επιστροφής 7 Ημερών'),
      text: t(
        'If your playlist stops working and our team cannot fix it within 7 days, message us on WhatsApp and we refund your subscription.',
        'Αν η λίστα σας σταματήσει να λειτουργεί και η ομάδα μας δεν μπορεί να το διορθώσει μέσα σε 7 ημέρες, στείλτε μας μήνυμα στο WhatsApp και επιστρέφουμε τα χρήματα της συνδρομής σας.'
      ),
    },
  };
}
