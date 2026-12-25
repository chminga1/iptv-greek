/**
 * ============================================================================
 *  PILLARS & CLUSTERS: the internal SEO map of the site.
 *
 *  Pillar  = a main page that owns one topic.
 *  Cluster = a group of blog articles that supports exactly one pillar.
 *
 *  Every article names its cluster in its front matter (`cluster: ...`).
 *  From that, the site automatically builds:
 *    - the guides list on each pillar page      (pillar  -> articles)
 *    - the link at the end of each article      (article -> pillar)
 *    - the "Keep reading" cards                 (article -> same cluster first)
 *
 *  Cluster ids and topics are internal: never print them on a page.
 *  The build fails if an article uses an unknown cluster, or a cluster points
 *  to an unknown pillar.
 * ============================================================================
 */

import type { Lang } from '../i18n';

interface ArticleLink {
  text: string;
  label: string;
}

interface Pillar {
  /** Path of the pillar page, without the language. */
  path: string;
  /** Internal note: what this page covers, and what it leaves to the others. */
  topic: string;
  /** Public link to this page, shown at the end of its supporting articles. */
  articleLink: Record<Lang, ArticleLink>;
}

export const pillars = {
  home: {
    path: '/',
    topic: 'The service as a whole: what it is, what is included, quality and activation.',
    articleLink: {
      en: { text: 'Want to know what the service includes?', label: 'See the full overview' },
      gr: { text: 'Θέλετε να μάθετε τι περιλαμβάνει η υπηρεσία;', label: 'Δείτε την πλήρη παρουσίαση' },
    },
  },
  pricing: {
    path: '/pricing',
    topic: 'Plans, prices, payment, renewals and refunds.',
    articleLink: {
      en: { text: 'Ready to compare your options?', label: 'See all plans and prices' },
      gr: { text: 'Έτοιμοι να συγκρίνετε τις επιλογές σας;', label: 'Δείτε όλα τα πακέτα και τις τιμές' },
    },
  },
  devices: {
    path: '/devices',
    topic: 'Supported devices, player apps and installation.',
    articleLink: {
      en: { text: 'Looking for the right app for your device?', label: 'See supported devices and apps' },
      gr: { text: 'Ψάχνετε τη σωστή εφαρμογή για τη συσκευή σας;', label: 'Δείτε συσκευές και εφαρμογές' },
    },
  },
} satisfies Record<string, Pillar>;

export type PillarId = keyof typeof pillars;

interface Cluster {
  /** The one pillar this cluster supports. */
  pillar: PillarId;
  /** Internal note: which articles belong here. */
  topic: string;
}

export const clusters = {
  'devices-setup': {
    pillar: 'devices',
    topic: 'Installing and using the service on a device or player app.',
  },
  'choosing-buying': {
    pillar: 'pricing',
    topic: 'Comparing providers and plans before buying.',
  },
  'quality-troubleshooting': {
    pillar: 'home',
    topic: 'Picture quality, internet speed, buffering and other fixes.',
  },
} satisfies Record<string, Cluster>;

export type ClusterId = keyof typeof clusters;

export const clusterIds = Object.keys(clusters) as [ClusterId, ...ClusterId[]];

/** The pillar page that a cluster supports. */
export function pillarOf(cluster: ClusterId): Pillar {
  return pillars[clusters[cluster].pillar];
}

/** The closing link an article shows to its pillar page, in one language. */
export function pillarLink(cluster: ClusterId, lang: Lang): ArticleLink {
  return pillarOf(cluster).articleLink[lang];
}
