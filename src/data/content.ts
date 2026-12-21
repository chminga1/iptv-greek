/**
 * Marketing copy shared across pages: core features, content showcase,
 * how-it-works steps and channel categories.
 * Channel counts and cable figures are SAMPLE DATA: replace them in each project.
 */
import { business } from './business';
import type { IconName } from './icons';
import { siteConfig, formatPrice, perMonth, planLengths } from './siteConfig';

const { liveChannels, vodTitles, catchUpDays, countries } = business.catalogue;

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

export const coreFeatures: Feature[] = [
  {
    icon: 'sparkles',
    title: 'Ultra HD 4K & FHD',
    description: 'Crisp 4K, FHD and HD streams encoded in HEVC for cinema-grade picture at lower bandwidth.',
  },
  {
    icon: 'tv',
    title: 'Live TV & On Demand',
    description: `${liveChannels} live channels and ${vodTitles} movies & series in one subscription.`,
  },
  {
    icon: 'whatsapp',
    title: 'Simple WhatsApp Ordering',
    description: 'Choose your plan, order in the chat and receive your login details from our team.',
  },
  {
    icon: 'monitor',
    title: 'Multi-Device Viewing',
    description: 'One playlist on up to 3 devices — Smart TV, Fire Stick, phone, tablet or computer.',
  },
  {
    icon: 'history',
    title: `${catchUpDays}-Day Catch-Up & Full EPG`,
    description: `Missed the match? Rewind up to ${catchUpDays} days on supported channels and browse the TV guide.`,
  },
  {
    icon: 'headset',
    title: 'WhatsApp Support',
    description: 'Message our team on WhatsApp with questions about orders, setup or playback.',
  },
];

export const howItWorks: Feature[] = [
  {
    icon: 'tag',
    title: 'Choose Your Plan',
    description: `Pick a plan for ${planLengths}.`,
  },
  {
    icon: 'whatsapp',
    title: 'Order on WhatsApp',
    description: 'Confirm your order in the chat and receive your login details from our team.',
  },
  {
    icon: 'play',
    title: 'Start Streaming',
    description: `Open your favourite player app, sign in and enjoy ${liveChannels} channels on any screen.`,
  },
];

export const supportedDevices: { label: string; icon: IconName }[] = [
  { label: 'Smart TV', icon: 'tv' },
  { label: 'Fire Stick', icon: 'stick' },
  { label: 'Apple TV', icon: 'apple' },
  { label: 'Android', icon: 'smartphone' },
  { label: 'iOS', icon: 'tablet' },
  { label: 'MAG Box', icon: 'box' },
  { label: 'Windows', icon: 'monitor' },
  { label: 'macOS', icon: 'laptop' },
];

export const channelCategories: { icon: IconName; title: string; count: string; description: string }[] = [
  { icon: 'trophy', title: 'Sports', count: '1,800+', description: 'Football, motorsport, basketball, combat sports, tennis & PPV.' },
  { icon: 'film', title: 'Cinema', count: '2,400+', description: 'Premium movie channels plus 24/7 genre channels.' },
  { icon: 'newspaper', title: 'News', count: '900+', description: 'Global and local news networks in dozens of languages.' },
  { icon: 'smile', title: 'Kids', count: '650+', description: 'Cartoons, learning channels and safe family viewing.' },
  { icon: 'compass', title: 'Documentaries', count: '700+', description: 'Nature, history, science and true-crime channels.' },
  { icon: 'globe', title: 'International', count: '15,000+', description: `Channels from ${countries} countries.` },
];

export const comparisonRows: { feature: string; us: string | boolean; cable: string | boolean }[] = [
  { feature: 'Monthly cost', us: `From ${formatPrice(Math.min(...siteConfig.pricing.map(perMonth)))}`, cable: '€80 – €140' },
  { feature: 'Live channels', us: liveChannels, cable: '150 – 300' },
  { feature: 'On-demand movies & series', us: vodTitles, cable: 'Limited, often extra' },
  { feature: '4K Ultra HD streams', us: true, cable: 'Selected channels' },
  { feature: 'Plan length', us: planLengths, cable: '12 – 24 months' },
  { feature: 'Installation', us: 'Self-setup with guides', cable: 'Technician visit' },
  { feature: 'Watch on phone, tablet & laptop', us: true, cable: false },
  { feature: `${catchUpDays}-day catch-up`, us: 'On supported channels', cable: false },
  { feature: 'International channels', us: `${countries} countries`, cable: 'Paid add-ons' },
  { feature: 'Support', us: 'WhatsApp', cable: 'Call-centre hours' },
];

/**
 * Optional editorial photography behind a section band.
 *
 * Drop a file in `public/` and give its root-relative path, e.g.
 * '/bands/living-room.jpg'. Left empty, the band draws its vector fallback
 * instead and no request is made — nothing breaks either way.
 *
 * Keep the subject calm and the frame uncluttered: the band renders it
 * desaturated at about 10% presence, behind type and buttons.
 */
export const bandImages = {
  /**
   * Living-room scene behind "Why viewers switch". Rendered blurred,
   * cooled and under an ice/sky veil, so the frame stays calm behind the
   * heading and the cards. Empty = plain ice surface, no request.
   */
  whySwitch: '/images/why-switch-bg.jpg',

  /**
   * Every screen in one room, behind "Watch on any screen". Rendered with
   * the clear treatment: the devices in the picture are the point, so it
   * is barely blurred and sits under the lighter veil.
   */
  devices: '/images/devices-bg.jpg',

  /** The catalogue wall behind the home hero. Empty = gradients only. */
  hero: '/hero-wall.jpg',

  /** Features -> pricing transition. Suits people watching a match together. */
  ctaTransition: '',
};
