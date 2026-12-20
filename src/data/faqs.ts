import { business } from './business';
import type { IconName } from './icons';
import type { PillarId } from './pillars';
import { joinWith, planLengths, siteConfig } from './siteConfig';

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

const { contact, pricing } = siteConfig;
const trial = [business.trialLength, 'trial'].filter(Boolean).join(' ');
const setupPlans = pricing.filter((p) => p.setupAssistance).map((p) => p.name);
/** Joins the parts that are filled in; unconfirmed facts (null) are skipped. */
const text = (...parts: (string | null | false)[]) => parts.filter(Boolean).join(' ');

/**
 * Business facts come from business.ts and siteConfig.ts. Do not type them here.
 *
 * Each question lives in ONE place only, so pages never repeat each other:
 *   - pillarFaqs:    shown on its own pillar page (one list per pillar)
 *   - faqCategories: general support questions, shown on /faq
 */
export const pillarFaqs: Record<PillarId, Faq[]> = {
  home: [
    {
      question: 'How do I receive my login details?',
      answer:
        text(
        `You order on WhatsApp. Once your order is confirmed, our team sends you your M3U link and Xtream Codes login${business.deliveryChannel ? ` by ${business.deliveryChannel}` : ''}.`,
        business.deliveryTime ? `Usual delivery time: ${business.deliveryTime}.` : 'You can ask about the delivery time in the same chat.',
      ),
    },
    {
      question: 'Can I try the service before I pay?',
      answer:
        `Yes. Request a free ${trial} on WhatsApp, so you can test the quality on your own devices and connection before you order.`,
    },
    {
      question: 'What do I need to get started?',
      answer:
        'A compatible device (Smart TV, Fire Stick, Android box, phone, tablet or computer), an IPTV player app, and a stable internet connection of at least 15 Mbps for HD or 25 Mbps for 4K.',
    },
    {
      question: 'Do you really offer 4K content?',
      answer:
        'Yes, on supported channels and titles. You also need a device and an internet connection that can handle 4K.',
    },
    {
      question: 'How long does a plan last?',
      answer:
        `You choose a plan for ${planLengths}. The Pricing page compares what each one includes.`,
    },
  ],
  pricing: [
    {
      question: 'How do I pay?',
      answer:
        text(
        'There is no checkout on this website. You order on WhatsApp and can ask how to pay in the same chat.',
        business.paymentMethods.length > 0 && `We accept ${joinWith(business.paymentMethods, 'and')}.`,
      ),
    },
    ...(business.guarantee
      ? [{ question: 'Is there a money-back guarantee?', answer: `Yes. ${business.guarantee.text}` }]
      : []),
    {
      question: 'Will my subscription renew automatically?',
      answer:
        text(
        'This website does not take payments, so it cannot charge you automatically. To order another period, message us on WhatsApp.',
        business.renewalPolicy,
      ),
    },
    {
      question: 'Can I upgrade my plan or add devices later?',
      answer:
        text(
        'Message us on WhatsApp to ask about changing your plan or watching on 2 or 3 devices at the same time.',
        business.planChangePolicy,
      ),
    },
  ],
  devices: [
    {
      question: 'Which devices are supported?',
      answer:
        'Practically all of them: Samsung & LG Smart TVs, Amazon Fire Stick and Fire TV, Android TV boxes, Apple TV, iPhone & iPad, Android phones, MAG boxes, Windows PCs and Macs. The setup guides on this page cover all of these except Android TV boxes. If you have one, ask us on WhatsApp.',
    },
    {
      question: 'Which player app do you recommend?',
      answer:
        'TiviMate offers the best experience on Android TV and Fire Stick, IBO Player is excellent on Samsung and LG TVs, and IPTV Smarters works well almost everywhere. Not sure which one to choose? Ask us on WhatsApp.',
    },
    {
      question: 'Can I watch on more than one device?',
      answer:
        'Yes. Every plan gives you one playlist that you can use on up to 3 devices — for example your TV, phone and laptop — but only one device can watch at a time. Want 2 or 3 devices watching at the same time? Text us on WhatsApp and we will set up a multi-screen plan for you.',
    },
    {
      question: 'Will you help me set it up?',
      answer:
        text(
        setupPlans.length > 0 && `Free setup assistance is included with these plans: ${joinWith(setupPlans, 'and')}.`,
        'On every plan, you can follow the setup guides on this page and ask questions on WhatsApp.',
      ),
    },
  ],
};

export const faqCategories: FaqCategory[] = [
  {
    id: 'getting-help',
    title: 'Getting Help',
    icon: 'headset',
    items: [
      {
        question: 'How do I contact support?',
        answer:
          text(
            `Message us on WhatsApp${contact.telegramHandle ? ' or Telegram' : ''}.`,
            business.supportHours && `Support hours: ${business.supportHours}.`,
            business.responseTime && `Average reply time: ${business.responseTime}.`,
          ),
      },
      {
        question: 'What should I send when I report a problem?',
        answer:
          "Tell us which device and app you use, the name of the channel, and the time the problem happened. These details help us find the cause.",
      },
    ],
  },
  {
    id: 'login-tv-guide',
    title: 'Login & TV Guide',
    icon: 'lock',
    items: [
      {
        question: 'Why does my app say \"invalid login\"?',
        answer:
          "Check for spaces at the start or end of your username and password, and make sure the server URL includes http:// and the port number.",
      },
      {
        question: 'Should I log in with Xtream Codes or an M3U link?',
        answer:
          "If your app offers Xtream Codes, use it: it loads channels, movies and the TV guide automatically. An M3U link is best for VLC and simpler players.",
      },
      {
        question: 'Why is my TV guide empty?',
        answer:
          "Give the guide a few minutes to download the first time you open the app, then refresh it from the app settings.",
      },
    ],
  },
  {
    id: 'quality-speed',
    title: 'Streaming Quality & Internet Speed',
    icon: 'gauge',
    items: [
      {
        question: 'What internet speed do I need?',
        answer:
          'We recommend 10 Mbps for SD, 15–20 Mbps for Full HD and 25+ Mbps for 4K per active stream. A wired Ethernet connection or 5 GHz Wi-Fi gives the most stable results.',
      },
      {
        question: 'Why does a channel buffer or freeze sometimes?',
        answer:
          'Common causes are local: weak Wi-Fi, an overloaded router or ISP throttling. Try a wired connection, restart your router, or switch to a lower quality stream. If it continues, message us on WhatsApp.',
      },
      {
        question: 'Do I need a VPN?',
        answer:
          'A VPN is not required, but some customers use one if their internet provider throttles streaming traffic.',
      },
    ],
  },
];
