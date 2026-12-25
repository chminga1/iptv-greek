/**
 * Marketing copy shared across pages: core features, content showcase,
 * how-it-works steps and channel categories.
 * Catalogue figures come from business.ts and are confirmed. The per-category
 * channel counts and the cable comparison figures below are still indicative.
 *
 * Text is written in both languages: t('English', 'Ελληνικά').
 */
import { getBusiness } from './business';
import type { IconName } from './icons';
import { getSite, formatPrice, perMonth } from './siteConfig';
import { translator, type Lang } from '../i18n';

export interface Feature {
  icon: IconName;
  title: string;
  description: string;
}

export function getContent(lang: Lang) {
  const t = translator(lang);
  const { siteConfig, planLengths } = getSite(lang);
  const { liveChannels, vodTitles, catchUpDays, countries } = getBusiness(lang).catalogue;

  const coreFeatures: Feature[] = [
    {
      icon: 'sparkles',
      title: t('Ultra HD 4K & FHD', 'Ultra HD 4K & FHD'),
      description: t(
        'Crisp 4K, FHD and HD streams encoded in HEVC for cinema-grade picture at lower bandwidth.',
        'Καθαρές ροές 4K, FHD και HD με κωδικοποίηση HEVC, για κινηματογραφική εικόνα με λιγότερα δεδομένα.'
      ),
    },
    {
      icon: 'tv',
      title: t('Live TV & On Demand', 'Ζωντανή TV & On Demand'),
      description: t(
        `${liveChannels} live channels and ${vodTitles} movies & series in one subscription.`,
        `${liveChannels} ζωντανά κανάλια και ${vodTitles} ταινίες και σειρές σε μία συνδρομή.`
      ),
    },
    {
      icon: 'whatsapp',
      title: t('Simple WhatsApp Ordering', 'Εύκολη παραγγελία στο WhatsApp'),
      description: t(
        'Choose your plan, order in the chat and receive your login details from our team.',
        'Διαλέξτε πακέτο, παραγγείλετε στη συνομιλία και λάβετε τα στοιχεία σύνδεσης από την ομάδα μας.'
      ),
    },
    {
      icon: 'monitor',
      title: t('Multi-Device Viewing', 'Παρακολούθηση σε πολλές συσκευές'),
      description: t(
        'One playlist on up to 3 devices — Smart TV, Fire Stick, phone, tablet or computer.',
        'Μία λίστα σε έως 3 συσκευές — Smart TV, Fire Stick, κινητό, tablet ή υπολογιστή.'
      ),
    },
    {
      icon: 'history',
      title: t(`${catchUpDays}-Day Catch-Up & Full EPG`, `Catch-Up ${catchUpDays} ημερών & πλήρες EPG`),
      description: t(
        `Missed the match? Rewind up to ${catchUpDays} days on supported channels and browse the TV guide.`,
        `Χάσατε τον αγώνα; Γυρίστε πίσω έως ${catchUpDays} ημέρες στα υποστηριζόμενα κανάλια και δείτε το πρόγραμμα.`
      ),
    },
    {
      icon: 'headset',
      title: t('WhatsApp Support', 'Υποστήριξη στο WhatsApp'),
      description: t(
        'Message our team on WhatsApp with questions about orders, setup or playback.',
        'Στείλτε μήνυμα στην ομάδα μας για παραγγελίες, εγκατάσταση ή προβλήματα αναπαραγωγής.'
      ),
    },
  ];

  const howItWorks: Feature[] = [
    {
      icon: 'tag',
      title: t('Choose Your Plan', 'Διαλέξτε πακέτο'),
      description: t(`Pick a plan for ${planLengths}.`, `Επιλέξτε πακέτο για ${planLengths}.`),
    },
    {
      icon: 'whatsapp',
      title: t('Order on WhatsApp', 'Παραγγείλετε στο WhatsApp'),
      description: t(
        'Confirm your order in the chat and receive your login details from our team.',
        'Επιβεβαιώστε την παραγγελία στη συνομιλία και λάβετε τα στοιχεία σύνδεσής σας.'
      ),
    },
    {
      icon: 'play',
      title: t('Start Streaming', 'Ξεκινήστε την προβολή'),
      description: t(
        `Open your favourite player app, sign in and enjoy ${liveChannels} channels on any screen.`,
        `Ανοίξτε την εφαρμογή σας, συνδεθείτε και απολαύστε ${liveChannels} κανάλια σε κάθε οθόνη.`
      ),
    },
  ];

  const supportedDevices: { label: string; icon: IconName }[] = [
    { label: 'Smart TV', icon: 'tv' },
    { label: 'Fire Stick', icon: 'stick' },
    { label: 'Apple TV', icon: 'apple' },
    { label: 'Android', icon: 'smartphone' },
    { label: 'iOS', icon: 'tablet' },
    { label: 'MAG Box', icon: 'box' },
    { label: 'Windows', icon: 'monitor' },
    { label: 'macOS', icon: 'laptop' },
  ];

  const channelCategories: { icon: IconName; title: string; count: string; description: string }[] = [
    {
      icon: 'trophy',
      title: t('Sports', 'Αθλητικά'),
      count: '1,800+',
      description: t(
        'Football, motorsport, basketball, combat sports, tennis & PPV.',
        'Ποδόσφαιρο, μηχανοκίνητα, μπάσκετ, μαχητικά αθλήματα, τένις & PPV.'
      ),
    },
    {
      icon: 'film',
      title: t('Cinema', 'Κινηματογράφος'),
      count: '2,400+',
      description: t(
        'Premium movie channels plus 24/7 genre channels.',
        'Premium κανάλια ταινιών και κανάλια 24/7 ανά είδος.'
      ),
    },
    {
      icon: 'newspaper',
      title: t('News', 'Ειδήσεις'),
      count: '900+',
      description: t(
        'Global and local news networks in dozens of languages.',
        'Διεθνή και τοπικά ειδησεογραφικά δίκτυα σε δεκάδες γλώσσες.'
      ),
    },
    {
      icon: 'smile',
      title: t('Kids', 'Παιδικά'),
      count: '650+',
      description: t(
        'Cartoons, learning channels and safe family viewing.',
        'Κινούμενα σχέδια, εκπαιδευτικά κανάλια και ασφαλής οικογενειακή προβολή.'
      ),
    },
    {
      icon: 'compass',
      title: t('Documentaries', 'Ντοκιμαντέρ'),
      count: '700+',
      description: t(
        'Nature, history, science and true-crime channels.',
        'Κανάλια φύσης, ιστορίας, επιστήμης και αληθινού εγκλήματος.'
      ),
    },
    {
      icon: 'globe',
      title: t('International', 'Διεθνή'),
      count: '15,000+',
      description: t(`Channels from ${countries} countries.`, `Κανάλια από ${countries} χώρες.`),
    },
  ];

  const comparisonRows: { feature: string; us: string | boolean; cable: string | boolean }[] = [
    {
      feature: t('Monthly cost', 'Μηνιαίο κόστος'),
      us: t(
        `From ${formatPrice(Math.min(...siteConfig.pricing.map(perMonth)))}`,
        `Από ${formatPrice(Math.min(...siteConfig.pricing.map(perMonth)))}`
      ),
      cable: '€80 – €140',
    },
    { feature: t('Live channels', 'Ζωντανά κανάλια'), us: liveChannels, cable: '150 – 300' },
    {
      feature: t('On-demand movies & series', 'Ταινίες & σειρές on demand'),
      us: vodTitles,
      cable: t('Limited, often extra', 'Περιορισμένες, συχνά με χρέωση'),
    },
    {
      feature: t('4K Ultra HD streams', 'Ροές 4K Ultra HD'),
      us: true,
      cable: t('Selected channels', 'Σε επιλεγμένα κανάλια'),
    },
    {
      feature: t('Plan length', 'Διάρκεια πακέτου'),
      us: planLengths,
      cable: t('12 – 24 months', '12 – 24 μήνες'),
    },
    {
      feature: t('Installation', 'Εγκατάσταση'),
      us: t('Self-setup with guides', 'Μόνοι σας, με οδηγούς'),
      cable: t('Technician visit', 'Επίσκεψη τεχνικού'),
    },
    { feature: t('Watch on phone, tablet & laptop', 'Προβολή σε κινητό, tablet & laptop'), us: true, cable: false },
    {
      feature: t(`${catchUpDays}-day catch-up`, `Catch-up ${catchUpDays} ημερών`),
      us: t('On supported channels', 'Σε υποστηριζόμενα κανάλια'),
      cable: false,
    },
    {
      feature: t('International channels', 'Διεθνή κανάλια'),
      us: t(`${countries} countries`, `${countries} χώρες`),
      cable: t('Paid add-ons', 'Επιπλέον χρέωση'),
    },
    {
      feature: t('Support', 'Υποστήριξη'),
      us: 'WhatsApp',
      cable: t('Call-centre hours', 'Ωράριο τηλεφωνικού κέντρου'),
    },
  ];

  return { coreFeatures, howItWorks, supportedDevices, channelCategories, comparisonRows };
}

/**
 * Optional editorial photography behind a section band. Language-independent.
 *
 * Drop a file in `public/` and give its root-relative path. Left empty, the
 * band draws its vector fallback instead and no request is made.
 */
export const bandImages = {
  /** Living-room scene behind "Why viewers switch". */
  whySwitch: '/images/why-switch-bg.jpg',
  /** Every screen in one room, behind "Watch on any screen". */
  devices: '/images/devices-bg.jpg',
  /** The catalogue wall behind the home hero. */
  hero: '/hero-wall.jpg',
  /** Features -> pricing transition. */
  ctaTransition: '',
};
