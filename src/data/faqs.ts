import { getBusiness } from './business';
import type { IconName } from './icons';
import type { PillarId } from './pillars';
import { getSite, joinWith } from './siteConfig';
import { translator, type Lang } from '../i18n';

export interface Faq {
  question: string;
  answer: string;
}

export interface FaqCategory {
  id: string;
  title: string;
  icon: IconName;
  items: Faq[];
}

/** Joins the parts that are filled in; unconfirmed facts (null) are skipped. */
const text = (...parts: (string | null | false)[]) => parts.filter(Boolean).join(' ');

/**
 * Business facts come from business.ts and siteConfig.ts. Do not type them here.
 *
 * Each question lives in ONE place only, so pages never repeat each other:
 *   - pillarFaqs:    shown on its own pillar page (one list per pillar)
 *   - faqCategories: general support questions, shown on /faq
 */
export function getFaqs(lang: Lang) {
  const t = translator(lang);
  const business = getBusiness(lang);
  const { siteConfig, planLengths } = getSite(lang);
  const { contact, pricing } = siteConfig;

  const trial = [business.trialLength, t('trial', 'δοκιμή')].filter(Boolean).join(' ');
  const setupPlans = pricing.filter((p) => p.setupAssistance).map((p) => p.name);
  const and = t('and', 'και');

  const pillarFaqs: Record<PillarId, Faq[]> = {
    home: [
      {
        question: t('How do I receive my login details?', 'Πώς θα λάβω τα στοιχεία σύνδεσής μου;'),
        answer: text(
          t(
            `You order on WhatsApp. Once your order is confirmed, our team sends you your M3U link and Xtream Codes login${business.deliveryChannel ? ` by ${business.deliveryChannel}` : ''}.`,
            `Παραγγέλνετε στο WhatsApp. Μόλις επιβεβαιωθεί η παραγγελία, η ομάδα μας σας στέλνει τον σύνδεσμο M3U και τα στοιχεία Xtream Codes${business.deliveryChannel ? ` μέσω ${business.deliveryChannel}` : ''}.`
          ),
          business.deliveryTime
            ? t(`Usual delivery time: ${business.deliveryTime}.`, `Συνήθης χρόνος παράδοσης: ${business.deliveryTime}.`)
            : t(
                'You can ask about the delivery time in the same chat.',
                'Μπορείτε να ρωτήσετε για τον χρόνο παράδοσης στην ίδια συνομιλία.'
              )
        ),
      },
      {
        question: t('Can I try the service before I pay?', 'Μπορώ να δοκιμάσω πριν πληρώσω;'),
        answer: t(
          `Yes. Request a free ${trial} on WhatsApp, so you can test the quality on your own devices and connection before you order.`,
          `Ναι. Ζητήστε δωρεάν ${trial} στο WhatsApp, ώστε να δοκιμάσετε την ποιότητα στις δικές σας συσκευές και σύνδεση πριν παραγγείλετε.`
        ),
      },
      {
        question: t('What do I need to get started?', 'Τι χρειάζομαι για να ξεκινήσω;'),
        answer: t(
          'A compatible device (Smart TV, Fire Stick, Android box, phone, tablet or computer), an IPTV player app, and a stable internet connection of at least 15 Mbps for HD or 25 Mbps for 4K.',
          'Μια συμβατή συσκευή (Smart TV, Fire Stick, Android box, κινητό, tablet ή υπολογιστή), μια εφαρμογή IPTV player και σταθερή σύνδεση τουλάχιστον 15 Mbps για HD ή 25 Mbps για 4K.'
        ),
      },
      {
        question: t('Do you really offer 4K content?', 'Προσφέρετε πραγματικά περιεχόμενο 4K;'),
        answer: t(
          'Yes, on supported channels and titles. You also need a device and an internet connection that can handle 4K.',
          'Ναι, σε υποστηριζόμενα κανάλια και τίτλους. Χρειάζεστε επίσης συσκευή και σύνδεση που αντέχουν 4K.'
        ),
      },
      {
        question: t('How long does a plan last?', 'Πόσο διαρκεί ένα πακέτο;'),
        answer: t(
          `You choose a plan for ${planLengths}. The Pricing page compares what each one includes.`,
          `Επιλέγετε πακέτο για ${planLengths}. Η σελίδα Τιμές συγκρίνει τι περιλαμβάνει το καθένα.`
        ),
      },
    ],
    pricing: [
      {
        question: t('How do I pay?', 'Πώς πληρώνω;'),
        answer: text(
          t(
            'There is no checkout on this website. You order on WhatsApp and can ask how to pay in the same chat.',
            'Δεν υπάρχει ταμείο σε αυτόν τον ιστότοπο. Παραγγέλνετε στο WhatsApp και ρωτάτε για την πληρωμή στην ίδια συνομιλία.'
          ),
          business.paymentMethods.length > 0 &&
            t(
              `We accept ${joinWith(business.paymentMethods, and)}.`,
              `Δεχόμαστε ${joinWith(business.paymentMethods, and)}.`
            )
        ),
      },
      ...(business.guarantee
        ? [
            {
              question: t('Is there a money-back guarantee?', 'Υπάρχει εγγύηση επιστροφής χρημάτων;'),
              answer: t(`Yes. ${business.guarantee.text}`, `Ναι. ${business.guarantee.text}`),
            },
          ]
        : []),
      {
        question: t('Will my subscription renew automatically?', 'Ανανεώνεται αυτόματα η συνδρομή μου;'),
        answer: text(
          t(
            'This website does not take payments, so it cannot charge you automatically. To order another period, message us on WhatsApp.',
            'Αυτός ο ιστότοπος δεν δέχεται πληρωμές, οπότε δεν μπορεί να σας χρεώσει αυτόματα. Για νέα περίοδο, στείλτε μας μήνυμα στο WhatsApp.'
          ),
          business.renewalPolicy
        ),
      },
      {
        question: t('Can I upgrade my plan or add devices later?', 'Μπορώ να αναβαθμίσω ή να προσθέσω συσκευές;'),
        answer: text(
          t(
            'Message us on WhatsApp to ask about changing your plan or watching on 2 or 3 devices at the same time.',
            'Στείλτε μας μήνυμα στο WhatsApp για αλλαγή πακέτου ή για παρακολούθηση σε 2 ή 3 συσκευές ταυτόχρονα.'
          ),
          business.planChangePolicy
        ),
      },
    ],
    devices: [
      {
        question: t('Which devices are supported?', 'Ποιες συσκευές υποστηρίζονται;'),
        answer: t(
          'Practically all of them: Samsung & LG Smart TVs, Amazon Fire Stick and Fire TV, Android TV boxes, Apple TV, iPhone & iPad, Android phones, MAG boxes, Windows PCs and Macs. The setup guides on this page cover all of these except Android TV boxes. If you have one, ask us on WhatsApp.',
          'Πρακτικά όλες: Smart TV Samsung & LG, Amazon Fire Stick και Fire TV, Android TV box, Apple TV, iPhone & iPad, κινητά Android, MAG box, υπολογιστές Windows και Mac. Οι οδηγοί αυτής της σελίδας τις καλύπτουν όλες εκτός από τα Android TV box. Αν έχετε, ρωτήστε μας στο WhatsApp.'
        ),
      },
      {
        question: t('Which player app do you recommend?', 'Ποια εφαρμογή προτείνετε;'),
        answer: t(
          'TiviMate offers the best experience on Android TV and Fire Stick, IBO Player is excellent on Samsung and LG TVs, and IPTV Smarters works well almost everywhere. Not sure which one to choose? Ask us on WhatsApp.',
          'Το TiviMate προσφέρει την καλύτερη εμπειρία σε Android TV και Fire Stick, το IBO Player είναι εξαιρετικό σε τηλεοράσεις Samsung και LG, και το IPTV Smarters δουλεύει σχεδόν παντού. Δεν είστε σίγουροι; Ρωτήστε μας στο WhatsApp.'
        ),
      },
      {
        question: t('Can I watch on more than one device?', 'Μπορώ να βλέπω σε περισσότερες συσκευές;'),
        answer: t(
          'Yes. Every plan gives you one playlist that you can use on up to 3 devices — for example your TV, phone and laptop — but only one device can watch at a time. Want 2 or 3 devices watching at the same time? Text us on WhatsApp and we will set up a multi-screen plan for you.',
          'Ναι. Κάθε πακέτο σάς δίνει μία λίστα που μπορείτε να χρησιμοποιήσετε σε έως 3 συσκευές — π.χ. τηλεόραση, κινητό και laptop — αλλά μόνο μία συσκευή παρακολουθεί κάθε φορά. Θέλετε 2 ή 3 ταυτόχρονα; Στείλτε μας μήνυμα και θα σας ετοιμάσουμε πακέτο πολλαπλών οθονών.'
        ),
      },
      {
        question: t('Will you help me set it up?', 'Θα με βοηθήσετε στην εγκατάσταση;'),
        answer: text(
          setupPlans.length > 0 &&
            t(
              `Free setup assistance is included with these plans: ${joinWith(setupPlans, and)}.`,
              `Δωρεάν βοήθεια εγκατάστασης περιλαμβάνεται στα πακέτα: ${joinWith(setupPlans, and)}.`
            ),
          t(
            'On every plan, you can follow the setup guides on this page and ask questions on WhatsApp.',
            'Σε κάθε πακέτο μπορείτε να ακολουθήσετε τους οδηγούς αυτής της σελίδας και να ρωτήσετε στο WhatsApp.'
          )
        ),
      },
    ],
  };

  const faqCategories: FaqCategory[] = [
    {
      id: 'getting-help',
      title: t('Getting Help', 'Υποστήριξη'),
      icon: 'headset',
      items: [
        {
          question: t('How do I contact support?', 'Πώς επικοινωνώ με την υποστήριξη;'),
          answer: text(
            t(
              `Message us on WhatsApp${contact.telegramHandle ? ' or Telegram' : ''}.`,
              `Στείλτε μας μήνυμα στο WhatsApp${contact.telegramHandle ? ' ή στο Telegram' : ''}.`
            ),
            business.supportHours &&
              t(`Support hours: ${business.supportHours}.`, `Ώρες υποστήριξης: ${business.supportHours}.`),
            business.responseTime &&
              t(`Average reply time: ${business.responseTime}.`, `Μέσος χρόνος απάντησης: ${business.responseTime}.`)
          ),
        },
        {
          question: t('What should I send when I report a problem?', 'Τι να στείλω όταν αναφέρω πρόβλημα;'),
          answer: t(
            'Tell us which device and app you use, the name of the channel, and the time the problem happened. These details help us find the cause.',
            'Πείτε μας ποια συσκευή και εφαρμογή χρησιμοποιείτε, το όνομα του καναλιού και την ώρα που συνέβη. Αυτά μας βοηθούν να βρούμε την αιτία.'
          ),
        },
      ],
    },
    {
      id: 'login-tv-guide',
      title: t('Login & TV Guide', 'Σύνδεση & Πρόγραμμα TV'),
      icon: 'lock',
      items: [
        {
          question: t('Why does my app say "invalid login"?', 'Γιατί η εφαρμογή λέει «invalid login»;'),
          answer: t(
            'Check for spaces at the start or end of your username and password, and make sure the server URL includes http:// and the port number.',
            'Ελέγξτε για κενά στην αρχή ή στο τέλος του ονόματος χρήστη και του κωδικού, και βεβαιωθείτε ότι η διεύθυνση του server περιλαμβάνει http:// και τον αριθμό θύρας.'
          ),
        },
        {
          question: t('Should I log in with Xtream Codes or an M3U link?', 'Να συνδεθώ με Xtream Codes ή σύνδεσμο M3U;'),
          answer: t(
            'If your app offers Xtream Codes, use it: it loads channels, movies and the TV guide automatically. An M3U link is best for VLC and simpler players.',
            'Αν η εφαρμογή σας προσφέρει Xtream Codes, προτιμήστε το: φορτώνει αυτόματα κανάλια, ταινίες και πρόγραμμα. Ο σύνδεσμος M3U ταιριάζει καλύτερα σε VLC και απλούστερες εφαρμογές.'
          ),
        },
        {
          question: t('Why is my TV guide empty?', 'Γιατί είναι άδειο το πρόγραμμα TV;'),
          answer: t(
            'Give the guide a few minutes to download the first time you open the app, then refresh it from the app settings.',
            'Δώστε λίγα λεπτά στο πρόγραμμα να κατέβει την πρώτη φορά που ανοίγετε την εφαρμογή και μετά ανανεώστε το από τις ρυθμίσεις.'
          ),
        },
      ],
    },
    {
      id: 'quality-speed',
      title: t('Streaming Quality & Internet Speed', 'Ποιότητα & Ταχύτητα Σύνδεσης'),
      icon: 'gauge',
      items: [
        {
          question: t('What internet speed do I need?', 'Τι ταχύτητα σύνδεσης χρειάζομαι;'),
          answer: t(
            'We recommend 10 Mbps for SD, 15–20 Mbps for Full HD and 25+ Mbps for 4K per active stream. A wired Ethernet connection or 5 GHz Wi-Fi gives the most stable results.',
            'Προτείνουμε 10 Mbps για SD, 15–20 Mbps για Full HD και 25+ Mbps για 4K ανά ενεργή ροή. Η ενσύρματη σύνδεση Ethernet ή το Wi-Fi 5 GHz δίνουν τα πιο σταθερά αποτελέσματα.'
          ),
        },
        {
          question: t('Why does a channel buffer or freeze sometimes?', 'Γιατί κολλάει ή παγώνει ένα κανάλι;'),
          answer: t(
            'Common causes are local: weak Wi-Fi, an overloaded router or ISP throttling. Try a wired connection, restart your router, or switch to a lower quality stream. If it continues, message us on WhatsApp.',
            'Οι συνήθεις αιτίες είναι τοπικές: αδύναμο Wi-Fi, επιβαρυμένο router ή περιορισμοί του παρόχου. Δοκιμάστε ενσύρματη σύνδεση, επανεκκινήστε το router ή επιλέξτε χαμηλότερη ποιότητα. Αν συνεχίζεται, στείλτε μας μήνυμα.'
          ),
        },
        {
          question: t('Do I need a VPN?', 'Χρειάζομαι VPN;'),
          answer: t(
            'A VPN is not required, but some customers use one if their internet provider throttles streaming traffic.',
            'Το VPN δεν είναι απαραίτητο, αλλά κάποιοι πελάτες το χρησιμοποιούν αν ο πάροχός τους περιορίζει την κίνηση streaming.'
          ),
        },
      ],
    },
  ];

  return { pillarFaqs, faqCategories };
}
