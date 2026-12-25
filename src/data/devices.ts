import type { IconName } from './icons';
import { translator, type Lang } from '../i18n';

export interface PlayerApp {
  name: string;
  note: string;
  recommended?: boolean;
}

export interface SetupStep {
  title: string;
  body: string;
}

export interface DeviceGuide {
  id: string;
  label: string;
  shortLabel: string;
  icon: IconName;
  intro: string;
  setupTime: string;
  apps: PlayerApp[];
  steps: [SetupStep, SetupStep, SetupStep, SetupStep];
  tip: string;
}

/** Device setup guides, in one language. App names stay as they are. */
export function getDeviceGuides(lang: Lang): DeviceGuide[] {
  const t = translator(lang);
  const minutes = (n: number) => t(`${n} minutes`, `${n} λεπτά`);

  return [
    {
      id: 'smart-tv',
      label: 'Smart TV (Samsung / LG)',
      shortLabel: 'Smart TV',
      icon: 'tv',
      intro: t(
        'Samsung (Tizen) and LG (webOS) TVs run IPTV natively through their app stores — no extra hardware required.',
        'Οι τηλεοράσεις Samsung (Tizen) και LG (webOS) υποστηρίζουν IPTV μέσα από τα δικά τους app store — χωρίς επιπλέον συσκευή.'
      ),
      setupTime: minutes(5),
      apps: [
        {
          name: 'IBO Player',
          note: t('Best overall on Samsung & LG, clean EPG view', 'Η καλύτερη επιλογή σε Samsung & LG, καθαρό EPG'),
          recommended: true,
        },
        { name: 'IPTV Smarters', note: t('Familiar interface, supports Xtream Codes', 'Γνώριμο περιβάλλον, υποστηρίζει Xtream Codes') },
        { name: 'Smart IPTV', note: t('Lightweight option for older models', 'Ελαφριά επιλογή για παλαιότερα μοντέλα') },
      ],
      steps: [
        {
          title: t('Install the app', 'Εγκαταστήστε την εφαρμογή'),
          body: t(
            'Open the Samsung Apps / LG Content Store, search for "IBO Player" and install it.',
            'Ανοίξτε το Samsung Apps / LG Content Store, αναζητήστε «IBO Player» και εγκαταστήστε το.'
          ),
        },
        {
          title: t('Note your device ID', 'Σημειώστε το ID της συσκευής'),
          body: t(
            'Launch the app and write down the MAC address and device key shown on screen.',
            'Ανοίξτε την εφαρμογή και σημειώστε τη διεύθυνση MAC και το κλειδί που εμφανίζονται στην οθόνη.'
          ),
        },
        {
          title: t('Send it to us', 'Στείλτε τα σε εμάς'),
          body: t(
            'Share the MAC address and key with support on WhatsApp — we upload your playlist remotely.',
            'Στείλτε τη MAC και το κλειδί στην υποστήριξη μέσω WhatsApp — ανεβάζουμε τη λίστα σας εξ αποστάσεως.'
          ),
        },
        {
          title: t('Restart & stream', 'Επανεκκίνηση & προβολή'),
          body: t(
            'Close and reopen the app. Your channels, movies and EPG load automatically.',
            'Κλείστε και ξανανοίξτε την εφαρμογή. Κανάλια, ταινίες και EPG φορτώνουν αυτόματα.'
          ),
        },
      ],
      tip: t(
        'Connect your TV with an Ethernet cable for the most stable 4K playback.',
        'Συνδέστε την τηλεόραση με καλώδιο Ethernet για την πιο σταθερή αναπαραγωγή 4K.'
      ),
    },
    {
      id: 'fire-stick',
      label: 'Amazon Fire Stick',
      shortLabel: 'Fire Stick',
      icon: 'stick',
      intro: t(
        'Fire TV Stick 4K and Fire TV Cube are among the best-value IPTV devices — fast, affordable and fully supported.',
        'Τα Fire TV Stick 4K και Fire TV Cube είναι από τις πιο συμφέρουσες συσκευές IPTV — γρήγορα, οικονομικά και πλήρως υποστηριζόμενα.'
      ),
      setupTime: minutes(6),
      apps: [
        {
          name: 'TiviMate',
          note: t('Premium TV-guide experience, our top pick', 'Κορυφαία εμπειρία προγράμματος TV, η πρότασή μας'),
          recommended: true,
        },
        { name: 'IPTV Smarters', note: t('Easy login with Xtream Codes', 'Εύκολη σύνδεση με Xtream Codes') },
        { name: 'VLC', note: t('Free fallback player for M3U links', 'Δωρεάν εναλλακτική για συνδέσμους M3U') },
      ],
      steps: [
        {
          title: t('Allow app installs', 'Επιτρέψτε εγκαταστάσεις'),
          body: t(
            'Go to Settings → My Fire TV → Developer Options and enable "Apps from Unknown Sources" for Downloader.',
            'Ρυθμίσεις → My Fire TV → Developer Options και ενεργοποιήστε «Apps from Unknown Sources» για το Downloader.'
          ),
        },
        {
          title: t('Install Downloader', 'Εγκαταστήστε το Downloader'),
          body: t(
            'Search the Amazon App Store for "Downloader" and install it.',
            'Αναζητήστε «Downloader» στο Amazon App Store και εγκαταστήστε το.'
          ),
        },
        {
          title: t('Get your player', 'Κατεβάστε την εφαρμογή'),
          body: t(
            'Use Downloader to install TiviMate or IPTV Smarters using the link we send you.',
            'Με το Downloader εγκαταστήστε TiviMate ή IPTV Smarters από τον σύνδεσμο που σας στέλνουμε.'
          ),
        },
        {
          title: t('Log in', 'Συνδεθείτε'),
          body: t(
            'Open the player, choose "Xtream Codes", and enter the username, password and server URL we sent you.',
            'Ανοίξτε την εφαρμογή, επιλέξτε «Xtream Codes» και βάλτε όνομα χρήστη, κωδικό και διεύθυνση server.'
          ),
        },
      ],
      tip: t(
        'Clear the app cache every few weeks (Settings → Applications) to keep zapping instant.',
        'Καθαρίζετε την προσωρινή μνήμη κάθε λίγες εβδομάδες (Ρυθμίσεις → Applications) για γρήγορη εναλλαγή καναλιών.'
      ),
    },
    {
      id: 'mobile',
      label: t('Android & iOS', 'Android & iOS'),
      shortLabel: 'Android & iOS',
      icon: 'smartphone',
      intro: t(
        'Watch on the go on any iPhone, iPad, Android phone or tablet — at home on Wi-Fi or on mobile data.',
        'Παρακολουθήστε εν κινήσει σε iPhone, iPad, κινητό ή tablet Android — στο σπίτι με Wi-Fi ή με δεδομένα.'
      ),
      setupTime: minutes(3),
      apps: [
        {
          name: 'IPTV Smarters',
          note: t('Available on both App Store and Google Play', 'Διαθέσιμη σε App Store και Google Play'),
          recommended: true,
        },
        { name: 'IBO Player', note: t('Great for tablets with large-screen EPG', 'Ιδανική για tablet με μεγάλο EPG') },
        { name: 'VLC', note: t('Plays M3U playlists on any phone', 'Αναπαράγει λίστες M3U σε κάθε κινητό') },
      ],
      steps: [
        {
          title: t('Download the app', 'Κατεβάστε την εφαρμογή'),
          body: t(
            'Install IPTV Smarters from the App Store or Google Play.',
            'Εγκαταστήστε το IPTV Smarters από το App Store ή το Google Play.'
          ),
        },
        {
          title: t('Add a user', 'Προσθέστε χρήστη'),
          body: t(
            'Open the app, tap "Add User" and select "Login with Xtream Codes API".',
            'Ανοίξτε την εφαρμογή, πατήστε «Add User» και επιλέξτε «Login with Xtream Codes API».'
          ),
        },
        {
          title: t('Enter credentials', 'Βάλτε τα στοιχεία σας'),
          body: t(
            'Type in the name, username, password and server URL we sent you.',
            'Πληκτρολογήστε όνομα, όνομα χρήστη, κωδικό και διεύθυνση server που σας στείλαμε.'
          ),
        },
        {
          title: t('Start watching', 'Ξεκινήστε'),
          body: t(
            'Tap "Add User". Live TV, movies and series appear within seconds.',
            'Πατήστε «Add User». Ζωντανή TV, ταινίες και σειρές εμφανίζονται σε δευτερόλεπτα.'
          ),
        },
      ],
      tip: t(
        'Use AirPlay or Chromecast from your phone to send any stream to the big screen.',
        'Χρησιμοποιήστε AirPlay ή Chromecast από το κινητό για προβολή στη μεγάλη οθόνη.'
      ),
    },
    {
      id: 'computer',
      label: t('Windows & macOS', 'Windows & macOS'),
      shortLabel: t('Windows & Mac', 'Windows & Mac'),
      icon: 'laptop',
      intro: t(
        'Stream on your laptop or desktop with a native player — perfect for multi-view sports on a large monitor.',
        'Παρακολουθήστε στο laptop ή στον υπολογιστή σας με εφαρμογή — ιδανικό για αθλητικά σε μεγάλη οθόνη.'
      ),
      setupTime: minutes(4),
      apps: [
        {
          name: 'IPTV Smarters Pro',
          note: t('Native desktop app for Windows & macOS', 'Εφαρμογή για Windows & macOS'),
          recommended: true,
        },
        { name: 'VLC Media Player', note: t('Free, open source, plays M3U links', 'Δωρεάν, ανοιχτού κώδικα, παίζει M3U') },
        { name: 'MyIPTV Player', note: t('Windows Store app with EPG support', 'Εφαρμογή Windows Store με υποστήριξη EPG') },
      ],
      steps: [
        {
          title: t('Install a player', 'Εγκαταστήστε εφαρμογή'),
          body: t(
            'Download IPTV Smarters Pro or VLC from the official website.',
            'Κατεβάστε το IPTV Smarters Pro ή το VLC από την επίσημη ιστοσελίδα.'
          ),
        },
        {
          title: t('Open your playlist', 'Ανοίξτε τη λίστα σας'),
          body: t(
            'In VLC, go to Media → Open Network Stream. In Smarters, choose "Login with Xtream Codes".',
            'Στο VLC: Media → Open Network Stream. Στο Smarters: «Login with Xtream Codes».'
          ),
        },
        {
          title: t('Paste your link', 'Επικολλήστε τον σύνδεσμο'),
          body: t(
            'Paste the M3U URL or enter your Xtream login details.',
            'Επικολλήστε τη διεύθυνση M3U ή βάλτε τα στοιχεία Xtream.'
          ),
        },
        {
          title: t('Browse & play', 'Περιηγηθείτε & δείτε'),
          body: t(
            'Open the playlist view, pick a category and double-click any channel to start.',
            'Ανοίξτε τη λίστα, διαλέξτε κατηγορία και κάντε διπλό κλικ σε ένα κανάλι.'
          ),
        },
      ],
      tip: t(
        'Use a wired connection and close heavy background downloads for smooth 4K.',
        'Χρησιμοποιήστε ενσύρματη σύνδεση και κλείστε βαριές λήψεις για ομαλό 4K.'
      ),
    },
    {
      id: 'mag-apple-tv',
      label: 'MAG / Apple TV',
      shortLabel: 'MAG / Apple TV',
      icon: 'box',
      intro: t(
        'Dedicated set-top boxes deliver a traditional cable-box feel, with a remote-first interface the whole family can use.',
        'Οι αποκωδικοποιητές δίνουν την αίσθηση κλασικής συνδρομητικής TV, με χειρισμό από τηλεχειριστήριο για όλη την οικογένεια.'
      ),
      setupTime: minutes(5),
      apps: [
        {
          name: t('Built-in MAG portal', 'Ενσωματωμένο portal MAG'),
          note: t('No app needed — we activate your MAC address', 'Χωρίς εφαρμογή — ενεργοποιούμε τη MAC σας'),
          recommended: true,
        },
        { name: 'IPTVX (Apple TV)', note: t('Beautiful native tvOS interface', 'Όμορφο περιβάλλον tvOS') },
        { name: 'iPlayTV (Apple TV)', note: t('Fast zapping with full EPG', 'Γρήγορη εναλλαγή με πλήρες EPG') },
      ],
      steps: [
        {
          title: t('Find your MAC / install app', 'Βρείτε τη MAC / εγκαταστήστε εφαρμογή'),
          body: t(
            'MAG: the MAC address is on the sticker under the box. Apple TV: install IPTVX from the App Store.',
            'MAG: η MAC είναι στο αυτοκόλλητο κάτω από τη συσκευή. Apple TV: εγκαταστήστε το IPTVX από το App Store.'
          ),
        },
        {
          title: t('Send us your details', 'Στείλτε μας τα στοιχεία'),
          body: t(
            'Message support with your MAG MAC address, or note the Apple TV app ID if requested.',
            'Στείλτε στην υποστήριξη τη MAC του MAG ή το ID της εφαρμογής Apple TV αν ζητηθεί.'
          ),
        },
        {
          title: t('Add the portal', 'Προσθέστε το portal'),
          body: t(
            'MAG: go to Settings → Servers → Portals and enter the portal URL we send. Apple TV: add your M3U/Xtream login.',
            'MAG: Ρυθμίσεις → Servers → Portals και βάλτε τη διεύθυνση που στέλνουμε. Apple TV: προσθέστε M3U/Xtream.'
          ),
        },
        {
          title: t('Reboot & enjoy', 'Επανεκκίνηση & απόλαυση'),
          body: t(
            'Restart the box or relaunch the app — your full lineup loads with the TV guide.',
            'Επανεκκινήστε τη συσκευή ή την εφαρμογή — φορτώνουν όλα τα κανάλια με το πρόγραμμα.'
          ),
        },
      ],
      tip: t(
        'MAG 524/544 and Apple TV 4K (2nd gen or newer) are recommended for HEVC 4K content.',
        'Προτείνονται MAG 524/544 και Apple TV 4K (2ης γενιάς ή νεότερο) για περιεχόμενο HEVC 4K.'
      ),
    },
  ];
}
